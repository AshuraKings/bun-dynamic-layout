import MethodNotAllowed from "@/errors/MethodNotAllowed";
import type { BunRequest } from "bun";
import { authRoutes } from "./auth";
import { AppDataSource, extendedSoftDeleteRepository } from "@/configs";
import { Role } from "./auth/auth.model";
import { roleRepository } from "./auth/auth.repository";

export async function mainRoutes() {
    await AppDataSource.initialize();
    await seeding();
    return {
        '/': (req: BunRequest) => {
            if (req.method !== 'GET') {
                throw new MethodNotAllowed('Not allowed');
            }
            return new Response("Ok");
        },
        '/something-error': () => {
            throw new Error('any error');
        },
        ...authRoutes()
    }
}

async function seeding() {
    const roleNames = ['admin', 'common'];
    for (const name of roleNames) {
        const oldRole = await roleRepository.findByRoleName(name);
        if (!oldRole) {
            await roleRepository.save(roleRepository.create({ roleName: name }));
        }
    }
}
