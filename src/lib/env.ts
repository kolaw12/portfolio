import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
    server: {
        EMAIL_USER: z.string().email().optional(),
        EMAIL_APP_PASSWORD: z.string().min(16).optional(),
    },
    client: {},
    runtimeEnv: {
        EMAIL_USER: process.env.EMAIL_USER,
        EMAIL_APP_PASSWORD: process.env.EMAIL_APP_PASSWORD,
    },
});
