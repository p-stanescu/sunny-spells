import { z } from 'zod';

/*
Use Zod's interpreter because the browser's security policy blocks eval.
Load this configuration before importing modules that construct schemas.
*/
z.config({ jitless: true });
