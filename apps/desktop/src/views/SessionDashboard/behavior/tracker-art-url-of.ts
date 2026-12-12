/* @layer renderer-app @kind logic */
const trackerArtUrlOf = (folder: 'items' | 'areas', name: string): string => `${import.meta.env.BASE_URL}tracker/${folder}/${name}.webp`;

export { trackerArtUrlOf };
