# NestJS Mastra DB Chat — La Liga 2024/25

Boilerplate de chat con base de datos usando NestJS + NextJS + text-to-SQL. Pregunta en lenguaje natural sobre La Liga española y el agente genera y ejecuta las queries SQL automáticamente.

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 15 + Tailwind CSS |
| Backend | NestJS 10 + Vercel AI SDK |
| ORM | TypeORM |
| Base de datos | PostgreSQL 16 (Docker) |
| AI | OpenAI GPT-4o-mini via `ai` + `@ai-sdk/openai` |

## Estructura

```
.
├── docker-compose.yml      # PostgreSQL
├── .env.example
├── back/                   # NestJS API (puerto 4000)
│   ├── src/
│   │   ├── entities/       # Team, Player, Match, Standing
│   │   ├── database/       # TypeORM module + seed
│   │   ├── mastra/         # AI agent + SQL tool
│   │   └── chat/           # SSE endpoint POST /api/chat
│   └── data/
│       └── la-liga-seed.ts # 20 equipos, 44 jugadores, 50 partidos
└── front/                  # Next.js app (puerto 3000)
    └── src/app/
        └── components/
            └── Chat.tsx    # Chat UI con streaming
```

## Requisitos

- Node.js 20+
- Docker + Docker Compose
- OpenAI API Key

## Setup

```bash
# 1. Levantar PostgreSQL
docker compose up -d

# 2. Configurar OpenAI API Key
cp .env.example back/.env
# Editar back/.env → OPENAI_API_KEY=sk-...

# 3. Instalar dependencias del backend
cd back && npm install

# 4. Poblar la base de datos con datos de La Liga 2024/25
npm run seed

# 5. Iniciar el backend
npm run start:dev

# 6. En otra terminal, instalar y arrancar el frontend
cd ../front && npm install && npm run dev
```

Abrir http://localhost:3000

## Preguntas de ejemplo

- ¿Quién es el máximo goleador de La Liga?
- ¿Cuántos puntos tiene el Barcelona?
- Muéstrame los partidos de la jornada 1
- ¿Qué equipo tiene más victorias?
- Top 5 de la clasificación
- ¿Cuántos goles marcó Lewandowski?

## Datos incluidos

- **20 equipos** de La Liga 2024/25
- **44 jugadores** destacados con estadísticas (goles, asistencias, tarjetas)
- **50 partidos** (jornadas 1-5) con resultados reales
- **Clasificación final** completa de la temporada

## Cómo funciona

1. El usuario escribe una pregunta en lenguaje natural
2. El frontend envía la pregunta via `POST /api/chat` (SSE)
3. NestJS llama a OpenAI con un system prompt que describe el schema SQL
4. El agente genera una query SQL y la ejecuta con la tool `executeSql`
5. Los resultados vuelven como stream al frontend
