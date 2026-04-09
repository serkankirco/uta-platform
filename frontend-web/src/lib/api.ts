export const getApiUrl = (path: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
  // Ensure we don't end up with // if both baseUrl ends with / and path starts with /
  const sanitizedPath = path.startsWith('/') ? path.slice(1) : path;
  const sanitizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  
  return baseUrl ? `${sanitizedBase}${sanitizedPath}` : path;
};
