import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Jalur } from '../jalurs/jalur.entity';
import { User } from '../users/user.entity';

@Entity('insidens')
export class Insiden {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'int' })
  jalur_id;

  @Column({ type: 'int' })
  user_id;

  @Column({ type: 'varchar', length: 200 })
  judul;

  @Column({ type: 'text' })
  deskripsi;

  @Column({ type: 'varchar', length: 30, default: 'Sedang' })
  tingkat_keparahan;

  @Column({ type: 'varchar', length: 30, default: 'Aktif' })
  status;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto_name;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto_path;

  @CreateDateColumn()
  created_at;

  @UpdateDateColumn()
  updated_at;

  @ManyToOne(() => Jalur, (jalur) => jalur.insidens, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'jalur_id' })
  jalur;

  @ManyToOne(() => User, (user) => user.insidens, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user;
}
