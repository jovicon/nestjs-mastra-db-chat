import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Player } from './player.entity';
import { Standing } from './standing.entity';

@Entity('teams')
export class Team {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 100 })
  short_name: string;

  @Column({ length: 50 })
  city: string;

  @Column({ length: 100 })
  stadium: string;

  @Column({ nullable: true })
  founded_year: number;

  @OneToMany(() => Player, (player) => player.team)
  players: Player[];

  @OneToMany(() => Standing, (standing) => standing.team)
  standings: Standing[];
}
