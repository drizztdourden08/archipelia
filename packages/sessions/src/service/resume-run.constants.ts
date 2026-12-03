/* @layer core @kind config */
const RESUME_TEXT = {
  gone: 'This run is not in the list, so its room cannot resume.',
  busy: 'This room is already starting or running.',
  failed: (reason: string, port: number | undefined) =>
    (port === undefined
      ? `Could not resume the room: ${reason}`
      : `Could not resume the room on port ${port}: ${reason}. If another program holds that port, close it and resume again.`),
} as const;

export { RESUME_TEXT };
