/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-namespace */
import { z } from 'zod';

const envs = z.object({
  API_POS_INVENTORY: z.string(),
  API_POS_CASH_REGISTER: z.string(),
  GATEWAY_KEY: z.string(),
});

declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envs> {}
  }
}
