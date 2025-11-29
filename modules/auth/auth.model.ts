import { SoftDeleteEntity } from "@/configs";
import { Column, Entity, ManyToOne, OneToMany } from "typeorm";

@Entity({ name: 'roles' })
export class Role extends SoftDeleteEntity {
    @Column({ type: 'varchar', length: 255, name: 'role_name' })
    roleName: string = ''

    @OneToMany(() => UserRole, (userRole) => userRole.role)
    users: Promise<UserRole> = Promise.any([])
}

@Entity({ name: 'users' })
export class User extends SoftDeleteEntity {
    @Column({ type: 'varchar', length: 255, name: 'username' })
    username: string = ''

    @Column({ type: 'varchar', length: 1000, name: 'pass' })
    pass: string = ''

    @Column({ type: 'varchar', length: 255, name: 'full_name' })
    fullName: string = ''

    @OneToMany(() => UserRole, (userRole) => userRole.user)
    roles: Promise<UserRole> = Promise.any([])
}

@Entity({ name: 'user_role' })
export class UserRole extends SoftDeleteEntity {
    @ManyToOne(() => User, (user) => user.roles)
    user: User = new User()

    @ManyToOne(() => Role, (role) => role.users)
    role: Role = new Role()
}
