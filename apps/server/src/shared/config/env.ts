import 'dotenv/config';
import * as z from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(10000),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const error = z.prettifyError(parsed.error);
  console.log(error);
  process.exit(1);
}

export const env = parsed.data;
export type Env = typeof env;
