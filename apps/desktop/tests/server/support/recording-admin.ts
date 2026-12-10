/* @layer tests @kind test */
type RecordedCall = { type: string; params: Record<string, unknown> | undefined };

const calls: RecordedCall[] = [];

const answers: Record<string, unknown> = {};

const withAdmin = async (_context: unknown, work: (client: unknown) => Promise<unknown>) =>
  work({
    call: (type: string, params?: Record<string, unknown>) => {
      calls.push({ type, params });
      return Promise.resolve(answers[type]);
    },
    on: () => () => undefined,
    close: () => undefined,
  });

export { answers, calls, withAdmin };
