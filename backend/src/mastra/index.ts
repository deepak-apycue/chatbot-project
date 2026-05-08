import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { DuckDBStore } from "@mastra/duckdb";
import { MastraCompositeStore } from '@mastra/core/storage';
import { Observability, DefaultExporter, CloudExporter, SensitiveDataFilter } from '@mastra/observability';
import { weatherWorkflow } from './workflows/weather-workflow';
import { weatherAgent } from './agents/weather-agent';     // ← add your agent
import { documentWorkflow } from './workflows/document-workflow';
import { DocumentAgent } from './agents/document-agent';

let mastraInstance: Mastra | null = null;

async function createMastraInstance(): Promise<Mastra> {
  if (mastraInstance) return mastraInstance; // singleton guard

  const observabilityStore = await new DuckDBStore().getStore('observability');

  mastraInstance = new Mastra({
    workflows: { weatherWorkflow, documentWorkflow }, // ← add here
    agents: { weatherAgent, DocumentAgent },          // ← add here
    storage: new MastraCompositeStore({
      id: 'composite-storage',
      default: new LibSQLStore({
        id: 'mastra-storage',
        url: 'file:./mastra.db',
      }),
      domains: {
        observability: observabilityStore,
      },
    }),
    logger: new PinoLogger({
      name: 'Mastra',
      level: 'info',
    }),
    observability: new Observability({
      configs: {
        default: {
          serviceName: 'mastra',
          exporters: [
            new DefaultExporter(),
            new CloudExporter(),
          ],
          spanOutputProcessors: [
            new SensitiveDataFilter(),
          ],
        },
      },
    }),
  });

  return mastraInstance;
}

// Export a getter instead of a raw Promise
export const getMastra = async (): Promise<Mastra> => {
  return createMastraInstance();
};