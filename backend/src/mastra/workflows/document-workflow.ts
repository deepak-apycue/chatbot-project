import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

// Shared schema between steps
const documentContextSchema = z.object({
  query: z.string(),
  document: z.string(),
  relevantContent: z.string(),
  found: z.boolean(),
});

// Step 1: Search the document for relevant content
const searchDocument = createStep({
  id: 'search-document',
  description: 'Extracts relevant content from the document based on the query',
  inputSchema: z.object({
    query: z.string().describe('The question to answer'),
    document: z.string().describe('The document content to search within'),
  }),
  outputSchema: documentContextSchema,
  execute: async ({ inputData }) => {
    if (!inputData) {
      throw new Error('Input data not found');
    }

    const { query, document } = inputData;

    if (!document || document.trim() === '') {
      return {
        query,
        document,
        relevantContent: '',
        found: false,
      };
    }

    // Split into sentences
    const sentences = document
      .split(/(?<=[.?!])\s+/)
      .filter((s) => s.trim().length > 0);

    // Score sentences by keyword match
    const queryKeywords = query.toLowerCase().split(/\s+/);

    const scoredSentences = sentences.map((sentence) => {
      const lower = sentence.toLowerCase();
      const score = queryKeywords.filter((kw) => lower.includes(kw)).length;
      return { sentence, score };
    });

    const relevant = scoredSentences
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((s) => s.sentence)
      .join(' ');

    return {
      query,
      document,
      relevantContent: relevant,
      found: relevant.length > 0,
    };
  },
});

// Step 2: Answer the question using DocumentAgent
const answerQuestion = createStep({
  id: 'answer-question',
  description: 'Answers the query using only the relevant document content',
  inputSchema: documentContextSchema,
  outputSchema: z.object({
    answer: z.string(),
  }),
  execute: async ({ inputData, mastra }) => {
    if (!inputData) {
      throw new Error('Input data not found');
    }

    const agent = mastra?.getAgent('document-agent');
    if (!agent) {
      throw new Error('Document agent not found');
    }

    const { query, relevantContent, found } = inputData;

    if (!found || !relevantContent) {
      return {
        answer: 'The answer is not available in the provided document.',
      };
    }

    const prompt = `Document Content:
"""
${relevantContent}
"""

Question: ${query}

Answer strictly based on the document content above.`;

    const response = await agent.stream([
      {
        role: 'user',
        content: prompt,
      },
    ]);

    let answerText = '';
    for await (const chunk of response.textStream) {
      process.stdout.write(chunk);
      answerText += chunk;
    }

    return {
      answer: answerText,
    };
  },
});

// Workflow
const documentWorkflow = createWorkflow({
  id: 'document-workflow',
  inputSchema: z.object({
    query: z.string().describe('The question to answer'),
    document: z.string().describe('The document content'),
  }),
  outputSchema: z.object({
    answer: z.string(),
  }),
})
  .then(searchDocument)
  .then(answerQuestion);

documentWorkflow.commit();

export { documentWorkflow };