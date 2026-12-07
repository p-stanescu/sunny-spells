import { z } from 'zod';

export const apiBasePath = z.string().min(1).parse(process.env.API_BASE_PATH);
