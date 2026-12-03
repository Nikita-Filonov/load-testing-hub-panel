import * as z from 'zod/mini';

const config = z.object({
  serverUrl: z.string(),
  apiVersion: z.string(),
  apiDateFormat: z.string(),
  apiTimeFormat: z.string(),
  durationFormat: z.string(),
  pickerDateFormat: z.string(),
  pickerTimeFormat: z.string()
});

export type Config = z.infer<typeof config>;
export const runtimeConfig = z.partial(config);
