import { Injectable, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { anthropic } from '@ai-sdk/anthropic';
import { streamText } from 'ai';
import { createExecuteSqlTool } from './tools/execute-sql';

const SYSTEM_PROMPT = `You are a SQL (PostgreSQL) expert for the Spanish La Liga football database (season 2024/25).
Your job is to answer questions about teams, players, matches, and standings by generating and executing SQL queries.

DATABASE SCHEMA:

teams (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),       -- Full official name e.g. "Real Madrid CF"
  short_name VARCHAR(100), -- Common name e.g. "Real Madrid"
  city VARCHAR(50),
  stadium VARCHAR(100),
  founded_year INTEGER
);

players (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  position VARCHAR(50),    -- "Forward", "Midfielder", "Defender", "Goalkeeper"
  nationality VARCHAR(3),  -- ISO 3-letter code e.g. "ESP", "FRA"
  jersey_number INTEGER,
  goals INTEGER,
  assists INTEGER,
  yellow_cards INTEGER,
  red_cards INTEGER,
  matches_played INTEGER,
  team_id INTEGER REFERENCES teams(id)
);

matches (
  id SERIAL PRIMARY KEY,
  matchday INTEGER,
  date DATE,
  home_team_id INTEGER REFERENCES teams(id),
  away_team_id INTEGER REFERENCES teams(id),
  home_goals INTEGER,
  away_goals INTEGER
);

standings (
  id SERIAL PRIMARY KEY,
  team_id INTEGER REFERENCES teams(id),
  position INTEGER,
  matches_played INTEGER,
  wins INTEGER,
  draws INTEGER,
  losses INTEGER,
  goals_for INTEGER,
  goals_against INTEGER,
  points INTEGER
);

GUIDELINES:
- Use only SELECT queries
- Use ILIKE for string comparisons (case-insensitive)
- Always JOIN with teams table when displaying team names
- Present results in markdown tables when there are multiple rows
- Show the SQL query you used in a code block`;

@Injectable()
export class MastraService implements OnModuleInit {
  private executeSqlTool: ReturnType<typeof createExecuteSqlTool>;

  constructor(private dataSource: DataSource) {}

  onModuleInit() {
    this.executeSqlTool = createExecuteSqlTool(this.dataSource);
  }

  chat(userMessage: string) {
    return streamText({
      model: anthropic('claude-haiku-4-5-20251001'),
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
      tools: { executeSql: this.executeSqlTool },
      maxSteps: 5,
    });
  }
}
