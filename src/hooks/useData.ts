const dataMap: Map<string, unknown> = new Map();

export function useData<T>(cacheKey: string, fetch: () => Promise<T>): T {
  // console.log(`useData start: ${cacheKey}`);
  const cachedData = dataMap.get(cacheKey) as T | undefined;
  if (cachedData === undefined) {
    console.log(`useData run request: ${cacheKey}`);
    throw fetch().then((d) => dataMap.set(cacheKey, d));
  }
  // console.log(`useData resolved data: ${cachedData}`);
  return cachedData;
}
