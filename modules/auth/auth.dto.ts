import * as z from 'zod';

export const RegisterReq = z.object({
    username: z.string().nonempty().max(255),
    pass: z.string().nonempty().max(255).min(8),
    fullName: z.string().nonempty().max(255),
    roleName: z.string().nonempty().max(255),
});
