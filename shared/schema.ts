import { z } from "zod";

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  audioUrl?: string;
}

export const askQuestionSchema = z.object({
  question: z.string().min(1, "Question cannot be empty"),
});

export type AskQuestion = z.infer<typeof askQuestionSchema>;
