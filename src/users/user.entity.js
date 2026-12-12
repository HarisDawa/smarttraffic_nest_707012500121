import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Insiden } from '../insidens/insiden.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'varchar', length: 100 })
  name;

  @Column({ type: 'varchar', length: 150, unique: true })
  email;

  @Column({ type: 'varchar', length: 255 })
  password;

  @OneToMany(() => Insiden, (insiden) => insiden.user)
  insidens;
}
