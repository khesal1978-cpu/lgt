import { type Message } from "@shared/schema";

// This app uses in-memory storage for conversation history
// No persistent storage needed for this MVP

export interface IStorage {
  // No storage methods needed - conversations are client-side only
}

export class MemStorage implements IStorage {
  constructor() {
    // No state needed
  }
}

export const storage = new MemStorage();
