import os from 'os';

function getWifiIp() {
  const nets = os.networkInterfaces();
  let wifiIp = '127.0.0.1';
  let bestCandidate = null;

  for (const name of Object.keys(nets)) {
    // Skip virtual adapters
    const isVirtual = /vmnet|virtual|vbox|wsl|vethernet|loopback/i.test(name);
    if (isVirtual) continue;

    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        if (/wi-?fi|wireless|wlan/i.test(name)) {
          return net.address; // Direct WiFi match
        }
        if (!bestCandidate) {
          bestCandidate = net.address;
        }
      }
    }
  }

  return bestCandidate || '10.193.61.39';
}

export function wifiSyncPlugin() {
  const clients = new Set();
  let sharedState = null;

  return {
    name: 'vite-wifi-sync-plugin',
    configureServer(server) {
      // Periodic heartbeat to keep SSE connections alive on mobile devices
      setInterval(() => {
        for (const client of clients) {
          try {
            client.write(':heartbeat\n\n');
          } catch {
            clients.delete(client);
          }
        }
      }, 15000);

      server.middlewares.use((req, res, next) => {
        const url = req.url ? req.url.split('?')[0] : '';

        // Enable CORS
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
          res.statusCode = 200;
          res.end();
          return;
        }

        // 1. WiFi & Network Info Endpoint
        if (url === '/api/network-info') {
          const wifiIp = getWifiIp();
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            wifiIp,
            port: 3000,
            customerUrl: `http://${wifiIp}:3000/?view=customer`,
            ownerUrl: `http://${wifiIp}:3000/?view=owner`,
            activeConnections: clients.size
          }));
          return;
        }

        // 2. SSE Real-Time Sync Stream
        if (url === '/api/sync/events') {
          res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache, no-transform',
            'Connection': 'keep-alive'
          });
          res.write('retry: 2000\n\n');
          res.write(`:connected clients=${clients.size + 1}\n\n`);

          clients.add(res);

          req.on('close', () => {
            clients.delete(res);
          });
          return;
        }

        // 3. Broadcast Action Across All WiFi Devices
        if (url === '/api/sync/broadcast' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              const message = `data: ${JSON.stringify(data)}\n\n`;

              for (const client of clients) {
                try {
                  client.write(message);
                } catch {
                  clients.delete(client);
                }
              }

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, receivers: clients.size }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        // 4. Server State Sync
        if (url === '/api/state') {
          if (req.method === 'GET') {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ state: sharedState }));
            return;
          }
          if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => {
              try {
                sharedState = JSON.parse(body);
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: true }));
              } catch (e) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: e.message }));
              }
            });
            return;
          }
        }

        next();
      });
    }
  };
}
