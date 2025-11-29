import { BaseEntity, Column, DataSource, PrimaryColumn, Repository, type EntityTarget } from "typeorm";

export const AppDataSource = new DataSource({
    type: "cockroachdb",
    url: Bun.env.DATABASE_URL,
    //ssl: { rejectUnauthorized: false }, // For insecure connections only
    synchronize: true,
    logging: true,
    entities: ["modules/**/*.model.ts"],
    poolSize: 10,
    timeTravelQueries: false,
});

export class SoftDeleteEntity extends BaseEntity {
    @PrimaryColumn({ type: 'uuid', default: () => 'gen_random_uuid()' })
    id: string = crypto.randomUUID();

    @Column({ type: 'timestamp with time zone', default: () => 'now()', name: 'created_at' })
    createdAt: Date = new Date();

    @Column({ type: 'uuid', nullable: true, name: 'created_by' })
    createdBy?: string;

    @Column({ type: 'timestamp with time zone', nullable: true, name: 'updated_at' })
    updatedAt?: Date;

    @Column({ type: 'uuid', nullable: true, name: 'updated_by' })
    updatedBy?: string;

    @Column({ type: 'timestamp with time zone', nullable: true, name: 'deleted_at' })
    deletedAt?: Date;

    @Column({ type: 'uuid', nullable: true, name: 'deleted_by' })
    deletedBy?: string;
}

export function extendedSoftDeleteRepository<T extends SoftDeleteEntity>(target: EntityTarget<T>): Repository<T> {
    return AppDataSource.getRepository(target).extend({
        findAll() {
            return this.createQueryBuilder('v')
                .where('v.deleted_at IS NULL')
                .orderBy('v.created_at', 'ASC')
                .getMany();
        },
        softDelete(v: T, deleter: string) {
            v.updatedAt = new Date();
            v.updatedBy = deleter;
            v.deletedAt = v.updatedAt;
            v.updatedBy = deleter;
            return this.save(v);
        },
    });
}
