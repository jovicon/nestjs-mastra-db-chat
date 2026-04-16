import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Team } from '../../entities/team.entity';
import { Player } from '../../entities/player.entity';
import { Match } from '../../entities/match.entity';
import { Standing } from '../../entities/standing.entity';
import { teamsData, playersData, matchesData, standingsData } from '../../../data/la-liga-seed';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Team) private teamRepo: Repository<Team>,
    @InjectRepository(Player) private playerRepo: Repository<Player>,
    @InjectRepository(Match) private matchRepo: Repository<Match>,
    @InjectRepository(Standing) private standingRepo: Repository<Standing>,
    private dataSource: DataSource,
  ) {}

  async run() {
    await this.dataSource.query('TRUNCATE TABLE standings, matches, players, teams RESTART IDENTITY CASCADE');

    const teamMap = new Map<string, Team>();
    for (const t of teamsData) {
      const team = await this.teamRepo.save(this.teamRepo.create(t));
      teamMap.set(t.short_name, team);
    }
    console.log(`Inserted ${teamMap.size} teams`);

    for (const p of playersData) {
      const team = teamMap.get(p.team_short);
      if (!team) continue;
      await this.playerRepo.save(this.playerRepo.create({
        name: p.name,
        position: p.position,
        nationality: p.nationality,
        jersey_number: p.jersey,
        goals: p.goals,
        assists: p.assists,
        yellow_cards: p.yellow,
        red_cards: p.red,
        matches_played: p.played,
        team_id: team.id,
      }));
    }
    console.log(`Inserted ${playersData.length} players`);

    for (const m of matchesData) {
      const home = teamMap.get(m.home);
      const away = teamMap.get(m.away);
      if (!home || !away) continue;
      await this.matchRepo.save(this.matchRepo.create({
        matchday: m.matchday,
        date: m.date,
        home_team_id: home.id,
        away_team_id: away.id,
        home_goals: m.hg,
        away_goals: m.ag,
      }));
    }
    console.log(`Inserted ${matchesData.length} matches`);

    for (const s of standingsData) {
      const team = teamMap.get(s.short_name);
      if (!team) continue;
      await this.standingRepo.save(this.standingRepo.create({
        team_id: team.id,
        position: s.position,
        matches_played: s.played,
        wins: s.wins,
        draws: s.draws,
        losses: s.losses,
        goals_for: s.gf,
        goals_against: s.ga,
        points: s.points,
      }));
    }
    console.log(`Inserted ${standingsData.length} standings`);
    console.log('Seed completed!');
  }
}
