export const STATIC_MODE =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).has('static');
