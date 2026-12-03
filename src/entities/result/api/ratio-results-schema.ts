import * as z from 'zod/mini';

import type { RatioResult } from '../types/ratio-results';

const ratio: z.ZodMiniType<RatioResult> = z.lazy(() =>
  z.object({ id: z.string(), name: z.string(), ratio: z.number(), tasks: z.array(ratio) })
);
export const getRatioResultResponseSchema = z.object({ ratioTotal: z.array(ratio), ratioPerClass: z.array(ratio) });
