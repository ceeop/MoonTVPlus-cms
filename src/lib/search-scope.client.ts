import { isSpecialSourceContext } from '@/lib/special-source.client';

// 搜索页和播放页补搜必须使用相同的搜索范围和缓存键。
export function getSearchScope(tvboxOnly: boolean, privateOnly: boolean) {
  const mode = tvboxOnly ? 'tvbox' : privateOnly ? 'private' : '';
  const suffix = [
    isSpecialSourceContext() ? 'special' : '',
    'unified',
    typeof window !== 'undefined' &&
    (window as { RUNTIME_CONFIG?: { M3U8_ONLY?: boolean } }).RUNTIME_CONFIG?.M3U8_ONLY
      ? 'm3u8'
      : '',
    mode,
  ].filter(Boolean).join('_');

  return {
    params: mode ? `&${mode}Only=1` : '',
    getCacheKey: (query: string) => `search_cache_${query.trim()}_${suffix}`,
  };
}
