type StorageDriver = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const memory = new Map<string, string>();
const driver: StorageDriver = typeof window !== 'undefined' && window.localStorage
  ? window.localStorage
  : {
      getItem: (key) => memory.get(key) ?? null,
      setItem: (key, value) => { memory.set(key, value); },
      removeItem: (key) => { memory.delete(key); },
    };

export const webStorage = {
  getItem: async (key: string): Promise<string | null> => driver.getItem(key),
  setItem: async (key: string, value: string): Promise<void> => { driver.setItem(key, value); },
  removeItem: async (key: string): Promise<void> => { driver.removeItem(key); },
};
