/* @layer server @kind logic */
const failAt = (path: string, message: string): never => {
  throw new Error(`${path === '' ? 'The file' : path} ${message}`);
};

export { failAt };
