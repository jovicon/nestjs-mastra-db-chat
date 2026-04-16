import { tool } from 'ai';
import { z } from 'zod';
import { DataSource } from 'typeorm';

export function createExecuteSqlTool(dataSource: DataSource) {
  return tool({
    description: 'Executes a read-only SQL SELECT query against the La Liga database and returns results as JSON',
    parameters: z.object({
      query: z.string().describe('A valid SQL SELECT query against the La Liga database'),
    }),
    execute: async ({ query }) => {
      const trimmed = query.trim().toLowerCase();
      if (!trimmed.startsWith('select')) {
        return { error: 'Only SELECT queries are allowed' };
      }
      try {
        const results = await dataSource.query(query);
        return { data: results, rowCount: results.length };
      } catch (error) {
        return { error: `Query failed: ${error instanceof Error ? error.message : String(error)}` };
      }
    },
  });
}
