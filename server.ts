import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import AppServerModule from './src/main.server';

// The Express app is exported so that it can be used by serverless Functions.
export function app(): express.Express {
  const server = express();
  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');
  const indexHtml = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  // Example Express Rest API endpoints
  // server.get('/api/**', (req, res) => { });
  // simple in-memory store for jardins
  interface Jardin { id: number; adresse: string; status: boolean; date_entretien: string; surface: number; }
  const jardins: Jardin[] = [];

  server.use(express.json());

  server.get('/api/jardins', (req, res) => {
    res.json(jardins);
  });

  server.get('/api/jardins/:id', (req, res): void => {
    const id = Number(req.params.id);
    const item = jardins.find(j => j.id === id);
    if (!item) {
      res.status(404).send({ message: 'Not found' });
      return;
    }
    res.json(item);
  });

  server.post('/api/jardins', (req, res) => {
    const j: Jardin = req.body;
    if (!j.id) {
      j.id = Date.now();
    }
    jardins.push(j);
    res.status(201).json(j);
  });

  server.put('/api/jardins/:id', (req, res): void => {
    const id = Number(req.params.id);
    const idx = jardins.findIndex(j => j.id === id);
    if (idx === -1) {
      res.status(404).send({ message: 'Not found' });
      return;
    }
    const updated: Jardin = { ...jardins[idx], ...req.body };
    jardins[idx] = updated;
    res.json(updated);
  });

  server.delete('/api/jardins/:id', (req, res): void => {
    const id = Number(req.params.id);
    const idx = jardins.findIndex(j => j.id === id);
    if (idx === -1) {
      res.status(404).send({ message: 'Not found' });
      return;
    }
    jardins.splice(idx, 1);
    res.status(204).end();
  });
  // Serve static files from /browser
  server.get('**', express.static(browserDistFolder, {
    maxAge: '1y',
    index: 'index.html',
  }));

  // All regular routes use the Angular engine
  server.get('**', (req, res, next) => {
    const { protocol, originalUrl, baseUrl, headers } = req;

    commonEngine
      .render({
        bootstrap: AppServerModule,
        documentFilePath: indexHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;

  // Start up the Node server
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
