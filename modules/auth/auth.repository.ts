import { extendedSoftDeleteRepository } from "@/configs";
import { Role, User } from "./auth.model";

export const roleRepository = extendedSoftDeleteRepository(Role).extend({
    findByRoleName(roleName: string) {
        return this.createQueryBuilder('r')
            .where('r.role_name=:roleName ', { roleName })
            .andWhere('r.deleted_at IS NULL')
            .orderBy('r.created_at', 'ASC')
            .getOne();
    }
});

export const userRepository = extendedSoftDeleteRepository(User).extend({
    findByUsername(username: string) {
        return this.createQueryBuilder('u')
            .where('u.username=:username', { username })
            .andWhere('u.deleted_at IS NULL')
            .orderBy('u.created_at', 'ASC')
            .getOne();
    }
});
