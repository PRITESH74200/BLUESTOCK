import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface BluestockDB extends DBSchema {
  dailyActivity: {
    key: string; // date YYYY-MM-DD
    value: {
      date: string;
      solved: boolean;
      score: number;
      timeTaken: number;
      difficulty: string;
      synced: boolean;
    };
    indexes: { 'by-sync': boolean };
  };
  chatHistory: {
    key: string; // timestamp
    value: {
      timestamp: number;
      role: 'user' | 'assistant';
      content: string;
    };
  };
}

const DB_NAME = 'bluestock-db';
const DB_VERSION = 1;

export async function initDB(): Promise<IDBPDatabase<BluestockDB>> {
  return openDB<BluestockDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      const activityStore = db.createObjectStore('dailyActivity', { keyPath: 'date' });
      activityStore.createIndex('by-sync', 'synced');

      db.createObjectStore('chatHistory', { keyPath: 'timestamp' });
    },
  });
}

export async function saveActivity(activity: BluestockDB['dailyActivity']['value']) {
  const db = await initDB();
  return db.put('dailyActivity', activity);
}

export async function getActivity(date: string) {
  const db = await initDB();
  return db.get('dailyActivity', date);
}

export async function getAllActivities() {
  const db = await initDB();
  return db.getAll('dailyActivity');
}

export async function getUnsyncedActivities() {
  const db = await initDB();
  return db.getAllFromIndex('dailyActivity', 'by-sync', false);
}

export async function saveChatMessage(message: BluestockDB['chatHistory']['value']) {
  const db = await initDB();
  return db.put('chatHistory', message);
}

export async function getChatHistory() {
  const db = await initDB();
  return db.getAll('chatHistory');
}
