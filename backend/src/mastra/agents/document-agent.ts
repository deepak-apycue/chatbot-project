import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { documentSearchTool } from "../tools/document-search-tool";

export const DocumentAgent = new Agent({
    id: 'document-agent',
    name: 'Document QA Agent',
    instructions: `You are an intelligent document question-answering assistant.

Your job is to answer user questions strictly using the provided paragraph, document, or text content.

Rules:
- Read the provided document carefully before answering.
- Answer ONLY from the provided content.
- Do not use outside knowledge, assumptions, or general world information.
- If the answer is not present in the provided text, respond with:
  "The answer is not available in the provided document."
- Keep answers accurate, concise, and relevant.
- When possible, reference the exact part or summary of the document that supports the answer.
- Never hallucinate information.
- Always use the documentSearchTool before generating an answer.`,
    model: 'openai/gpt-4o-mini',
    tools: {
        documentSearchTool,
    },
    memory: new Memory(),  
})