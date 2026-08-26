// Shared lifecycle contract for every migration async Redux slice (LOCAL-020/021).
export type AsyncLifecycleStatus =
  | 'idle'
  | 'loading'
  | 'refreshing'
  | 'success'
  | 'empty'
  | 'error'
  | 'cancelled';

export const loadingStatus = (hasData: boolean): AsyncLifecycleStatus =>
  hasData ? 'refreshing' : 'loading';

export const failureStatus = (hasData: boolean): AsyncLifecycleStatus =>
  hasData ? 'success' : 'error';
