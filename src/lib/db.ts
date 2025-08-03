import { openDB, DBSchema, IDBPDatabase } from 'idb';

const DB_NAME = 'settings-db';
const STORE_NAME = 'settings';
const DB_VERSION = 1;

interface SettingsDB extends DBSchema {
  [STORE_NAME]: {
    key: string;
    value: any;
  };
}

let dbPromise: Promise<IDBPDatabase<SettingsDB>> | null = null;

const getDb = () => {
    if (typeof window === 'undefined') {
        return null;
    }
    if (!dbPromise) {
        dbPromise = openDB<SettingsDB>(DB_NAME, DB_VERSION, {
            upgrade(db) {
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME);
                }
            },
        });
    }
    return dbPromise;
};


export const setSetting = async (key: string, value: any) => {
  const db = await getDb();
  if (db) {
    return db.put(STORE_NAME, value, key);
  }
};

export const getSetting = async (key: string) => {
  const db = await getDb();
  if (db) {
    return db.get(STORE_NAME, key);
  }
  return undefined;
};
