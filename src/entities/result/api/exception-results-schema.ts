import * as z from 'zod/mini';

const exceptionResult = z.object({ id: z.number(), message: z.string(), numberOfExceptions: z.number() });
export const getExceptionResultsResponseSchema = z.object({ results: z.array(exceptionResult) });
export const getExceptionResultDetailsResponseSchema = z.object({
  details: z.extend(exceptionResult, { details: z.string() })
});
