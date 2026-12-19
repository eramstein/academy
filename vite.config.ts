import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import path from 'path';
import fs from 'fs';
import type { IncomingMessage, ServerResponse } from 'http';
import {
  buildModsManifest,
  imageContentType,
  readMergedEvents,
  resolveModImageFile,
  saveCatalogEvent,
  setProjectRoot,
  writeModsBundle,
  type EventRow,
} from './vite/mods.ts';

setProjectRoot(__dirname);

const EVENTS_JSON = path.resolve(__dirname, 'src/data/sim/events.json');

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [
    svelte(),
    {
      name: 'save-data-plugin',
      configureServer(server) {
        server.middlewares.use(devApiMiddleware);
      },
      configurePreviewServer(server) {
        server.middlewares.use(devApiMiddleware);
      },
      closeBundle() {
        writeModsBundle(path.resolve(__dirname, 'dist'));
      },
    },
  ],
  base: command === 'serve' ? '/' : '/artimine/',
  server: {
    watch: {
      // Avoid full reloads when editors / flavor pipeline write these files.
      ignored: [
        '**/src/data/sim/events.json',
        '**/mods/**',
        '**/src/data/sim/card_flavor_templates.json',
        '**/src/data/sim/npc_cards/**',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@lib': path.resolve(__dirname, './src/lib'),
      '@data': path.resolve(__dirname, './src/data'),
    },
  },
}));

function devApiMiddleware(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const sendJson = (status: number, payload: unknown) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(payload));
  };

  const readBody = (): Promise<string> =>
    new Promise((resolve, reject) => {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk.toString();
      });
      req.on('end', () => resolve(body));
      req.on('error', reject);
    });

  if (req.method === 'POST' && req.url === '/api/save-card') {
    readBody()
      .then((body) => {
        const newCard = JSON.parse(body);
        const filePath = path.resolve(__dirname, 'src/data/_all_cards.json');
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        let allCards = JSON.parse(fileContent);

        const existingIndex = allCards.findIndex((c: any) => c.id === newCard.id);
        if (existingIndex !== -1) {
          allCards[existingIndex] = newCard;
        } else {
          allCards.push(newCard);
        }

        allCards.sort((a: any, b: any) => (a.name || a.id).localeCompare(b.name || b.id));

        fs.writeFileSync(filePath, JSON.stringify(allCards, null, 2), 'utf-8');
        sendJson(200, { success: true });
      })
      .catch((error) => {
        console.error('Error saving card:', error);
        sendJson(500, { error: 'Failed to save card' });
      });
    return;
  }

  if (req.method === 'GET' && req.url === '/api/flavor-templates') {
    try {
      const filePath = path.resolve(__dirname, 'src/data/sim/card_flavor_templates.json');
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      sendJson(200, JSON.parse(fileContent));
    } catch (error) {
      console.error('Error reading flavor templates:', error);
      sendJson(500, { error: 'Failed to read flavor templates' });
    }
    return;
  }

  if (req.method === 'GET' && req.url === '/api/missing-card-images') {
    try {
      const templatesPath = path.resolve(__dirname, 'src/data/sim/card_flavor_templates.json');
      const cardsDir = path.resolve(__dirname, 'public/assets/images/cards');
      const templates = JSON.parse(fs.readFileSync(templatesPath, 'utf-8'));
      if (!Array.isArray(templates)) {
        sendJson(500, { error: 'card_flavor_templates.json is not an array' });
        return;
      }

      const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
      const existingBasenames = new Set<string>();
      if (fs.existsSync(cardsDir)) {
        for (const entry of fs.readdirSync(cardsDir, { withFileTypes: true })) {
          if (!entry.isFile()) continue;
          const ext = path.extname(entry.name).toLowerCase();
          if (!IMAGE_EXTS.has(ext)) continue;
          existingBasenames.add(path.basename(entry.name, path.extname(entry.name)));
        }
      }

      const missing = templates
        .filter(
          (row: { imageName?: string }) =>
            typeof row.imageName === 'string' &&
            row.imageName &&
            !existingBasenames.has(row.imageName)
        )
        .map((row: { imageName: string; imagePrompt?: string; name?: string }) => ({
          fileName: `${row.imageName}.jpg`,
          imageName: row.imageName,
          imagePrompt: typeof row.imagePrompt === 'string' ? row.imagePrompt : (row.name ?? ''),
          name: typeof row.name === 'string' ? row.name : row.imageName,
        }))
        .sort(
          (a: { fileName: string; name: string }, b: { fileName: string; name: string }) =>
            a.fileName.localeCompare(b.fileName) || a.name.localeCompare(b.name)
        );

      sendJson(200, {
        missing,
        count: missing.length,
        existingCount: existingBasenames.size,
        templateCount: templates.length,
      });
    } catch (error) {
      console.error('Error listing missing card images:', error);
      sendJson(500, { error: 'Failed to list missing card images' });
    }
    return;
  }

  if (req.method === 'GET' && req.url === '/api/mods') {
    try {
      sendJson(200, buildModsManifest());
    } catch (error) {
      console.error('Error reading mods:', error);
      sendJson(500, { error: 'Failed to read mods' });
    }
    return;
  }

  const modImageMatch = req.url?.match(/^\/mods\/([^/]+)\/images\/(activities|events)\/([^/?]+)/);
  if (req.method === 'GET' && modImageMatch) {
    const filePath = resolveModImageFile(modImageMatch[1], modImageMatch[2], modImageMatch[3]);
    if (!filePath) {
      sendJson(404, { error: 'Mod image not found' });
      return;
    }
    const contentType = imageContentType(filePath);
    if (!contentType) {
      sendJson(404, { error: 'Mod image not found' });
      return;
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', contentType);
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  if (req.method === 'GET' && req.url === '/api/events') {
    try {
      sendJson(200, readMergedEvents(EVENTS_JSON));
    } catch (error) {
      console.error('Error reading events:', error);
      sendJson(500, { error: 'Failed to read events' });
    }
    return;
  }

  if (req.method === 'GET' && req.url === '/api/legendaries') {
    try {
      const dir = path.resolve(__dirname, 'src/data/sim/legendaries');
      const templates = fs
        .readdirSync(dir)
        .filter((name) => name.endsWith('.json'))
        .map((name) => {
          const fileContent = fs.readFileSync(path.join(dir, name), 'utf-8');
          return JSON.parse(fileContent);
        });
      sendJson(200, templates);
    } catch (error) {
      console.error('Error reading legendaries:', error);
      sendJson(500, { error: 'Failed to read legendaries' });
    }
    return;
  }

  if (req.method === 'GET' && req.url === '/api/npc-cards') {
    try {
      const dir = path.resolve(__dirname, 'src/data/sim/npc_cards');
      const templates = fs
        .readdirSync(dir)
        .filter((name) => name.endsWith('.json'))
        .flatMap((name) => {
          const fileContent = fs.readFileSync(path.join(dir, name), 'utf-8');
          const parsed = JSON.parse(fileContent);
          return Array.isArray(parsed) ? parsed : [];
        });
      sendJson(200, templates);
    } catch (error) {
      console.error('Error reading npc cards:', error);
      sendJson(500, { error: 'Failed to read npc cards' });
    }
    return;
  }

  if (req.method === 'POST' && req.url === '/api/save-event') {
    readBody()
      .then((body) => {
        const newEvent = JSON.parse(body) as EventRow;
        if (!newEvent?.key || typeof newEvent.key !== 'string') {
          sendJson(400, { error: 'Event key is required' });
          return;
        }

        // Mod events stay in that mod's events.json. New keys go to events.json.
        saveCatalogEvent(EVENTS_JSON, newEvent);
        sendJson(200, { success: true, event: newEvent });
      })
      .catch((error) => {
        console.error('Error saving event:', error);
        sendJson(500, { error: 'Failed to save event' });
      });
    return;
  }

  next();
}
