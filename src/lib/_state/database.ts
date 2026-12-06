import Dexie from 'dexie';

// Initialize Dexie database
export const db = new Dexie('AcademyDB');

// Define schema
db.version(1).stores({
  savedGamesAcademy: 'id',
});

db.version(2).stores({
  eventTemplates: '++id',
});

db.version(3).stores({
  llmCache: 'key',
});

db.version(4).stores({
  usedFlavorTemplates: 'imageName',
});

db.version(5).stores({
  sceneImages: 'prompt',
});

db.version(6).stores({
  cardTemplates: 'id',
});

db.version(7).stores({
  llmCache: null,
});

db.version(8).stores({
  sceneImages: null,
});
