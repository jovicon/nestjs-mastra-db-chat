import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Team } from './team.entity';

@Entity('standings')
export class Standing {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Team, (team) => team.standings)
  @JoinColumn({ name: 'team_id' })
  team: Team;

  @Column()
  team_id: number;

  @Column({ default: 0 })
  matches_played: number;

  @Column({ default: 0 })
  wins: number;

  @Column({ default: 0 })
  draws: number;

  @Column({ default: 0 })
  losses: number;

  @Column({ default: 0 })
  goals_for: number;

  @Column({ default: 0 })
  goals_against: number;

  @Column({ default: 0 })
  points: number;

  @Column()
  position: number;
}
