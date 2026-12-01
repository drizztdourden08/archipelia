/* @layer core @kind logic */

const safeEntryName = (name: string): string | null => {
  const parts = name.replaceAll('\\', '/').split('/').filter((part) => part !== '' && part !== '.');
  if (parts.length === 0 || parts.some((part) => part === '..' || part.includes(':'))) return null;
  return parts.join('/');
};

export { safeEntryName };
