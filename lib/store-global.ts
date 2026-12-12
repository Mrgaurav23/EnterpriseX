import type { ERPRecord } from './store';
declare global {
  // eslint-disable-next-line no-var
  var globalStore: { data?: Record<string, ERPRecord[]>; nextId?: number } | undefined;
}
export const globalStore = global.globalStore ?? (global.globalStore = {});
