import { RegisterReq } from "./auth.dto";
import MethodNotAllowed from '@/errors/MethodNotAllowed';
import { roleRepository } from "./auth.repository";
import { ZodError } from "zod";

export async function register(req: Request): Promise<Response> {
    if (req.method !== 'POST') {
        throw new MethodNotAllowed('Invalid method access');
    }
    const body = await RegisterReq.parseAsync(await req.json());
    const role = await roleRepository.findByRoleName(body.roleName);
    if (!role) {
        throw new ZodError([{ code: 'invalid_value', message: 'roleName not found', path: ['roleName'], values: [body.roleName] }]);
    }
    return Response.json({ message: 'Success' }, { status: 201 });
}
