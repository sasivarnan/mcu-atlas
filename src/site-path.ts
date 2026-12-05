const basePath = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function sitePath(path = '') {
  return basePath + path;
}
