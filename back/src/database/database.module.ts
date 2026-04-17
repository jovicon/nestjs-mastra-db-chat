import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Team } from '../entities/team.entity';
import { Player } from '../entities/player.entity';
import { Match } from '../entities/match.entity';
import { Standing } from '../entities/standing.entity';
import { User } from '../entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('PGHOST', 'localhost'),
        port: configService.get<number>('PGPORT', 5432),
        username: configService.get('PGUSER', 'laliga'),
        password: configService.get('PGPASSWORD', 'laliga123'),
        database: configService.get('PGDATABASE', 'laliga_db'),
        entities: [Team, Player, Match, Standing, User],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([Team, Player, Match, Standing, User]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
