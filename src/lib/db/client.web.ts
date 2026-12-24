import type { AppDb } from "@/lib/db/types";

function createWebMemoryDb(): AppDb {
  const store = new Map<string, string>();
  return {
    async execAsync() {},
    async runAsync(source, ...params) {
      if (source.includes("meta") && params.length >= 2) {
        store.set(String(params[0]), String(params[1]));
        return { changes: 1 };
      }
      return { changes: 0 };
    },
    async getFirstAsync<T>(source: string, ...params: (string | number | null)[]): Promise<T | null> {
      if (source.includes("meta") && params.length >= 1) {
        const value = store.get(String(params[0]));
        return value !== undefined ? ({ value } as T) : null;
      }
      return null;
    },
    async getAllAsync<T>(): Promise<T[]> {
      return [];
    },
  };
}

let opened: Promise<AppDb> | null = null;

export async function getDb(): Promise<AppDb> {
  if (!opened) {
    opened = Promise.resolve(createWebMemoryDb());
  }
  return opened;
}
