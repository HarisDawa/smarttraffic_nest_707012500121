import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Insiden } from '../insidens/insiden.entity';

@Entity('jalurs')
export class Jalur {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'varchar', length: 150 })
  nama_jalur;

  @Column({ type: 'varchar', length: 200 })
  lokasi;

  @Column({ type: 'float', default: 1 })
  panjang_km;

  @Column({ type: 'varchar', length: 40, default: 'Lancar' })
  status_lalu_lintas;

  @CreateDateColumn()
  created_at;

  @UpdateDateColumn()
  updated_at;

  @OneToMany(() => Insiden, (insiden) => insiden.jalur)
  insidens;
}
