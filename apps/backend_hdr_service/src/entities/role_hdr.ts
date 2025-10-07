import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn
} from 'typeorm';
import { BaseRole } from './types';


@Entity({ name: 'role_hdr' })
export class RoleHdr {
    @PrimaryGeneratedColumn()
    role_id!: number;

    @Column({ type: 'varchar', length: 100, nullable: false })
    role_name!: string;

    @Column({ type: 'text', nullable: true })
    description!: string;

    @Column({ type: 'enum', enum: BaseRole, nullable: false })
    base_role!: BaseRole;

    @Column({ type: 'boolean', default: true, nullable: false })
    is_active!: boolean;

    @Column({ type: 'varchar', length: 100, nullable: false, default: 'system' })
    created_by!: string;

    @CreateDateColumn({ default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;

    @Column({ type: 'varchar', length: 100, nullable: false, default: 'system' })
    updated_by!: string;

    @UpdateDateColumn({ default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at!: Date;
}