import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const documentSearchTool = createTool({
  id: 'documentSearchTool',
  description: 'Search and extract relevant content from the provided document to answer user questions',
  inputSchema: z.object({
    query: z.string().describe('The question or keywords to search for in the document'),
    document: z.string().describe('The full document or paragraph content to search within'),
  }),
  outputSchema: z.object({
    relevantContent: z.string(),
    found: z.boolean(),
    source: z.string(),
  }),
  execute: async (inputData) => {
    return await searchDocument(inputData.query, inputData.document);
  },
});

const searchDocument = async (query: string, document: string) => {
  if (!document || document.trim() === '') {
    return {
      relevantContent: '',
      found: false,
      source: 'No document provided',
    };
  }

  // Split document into sentences/chunks
  const sentences = document
    .split(/(?<=[.?!])\s+/)
    .filter((s) => s.trim().length > 0);

  // Simple keyword matching
  const queryKeywords = query.toLowerCase().split(/\s+/);

  const scoredSentences = sentences.map((sentence) => {
    const lower = sentence.toLowerCase();
    const score = queryKeywords.filter((kw) => lower.includes(kw)).length;
    return { sentence, score };
  });

  // Get top relevant sentences
  const relevant = scoredSentences
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((s) => s.sentence)
    .join(' ');

  if (!relevant) {
    return {
      relevantContent: '',
      found: false,
      source: 'No relevant content found in the document',
    };
  }

  return {
    relevantContent: relevant,
    found: true,
    source: 'Extracted from provided document',
  };
};