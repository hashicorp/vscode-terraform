/**
 * Copyright IBM Corp. 2016, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

export interface MemoryIngestInput {
  user_id: string;
  text: string;
}

export interface MemoryRecallInput {
  text: string;
  mode?: 'strict';
}

export interface LongMemoryOptions {
  store?: 'sqlite';
  db_path?: string;
  tenant_id?: string;
  user_id?: string;
}

export interface MemoryProvider {
  ingest(input: MemoryIngestInput): Promise<unknown>;
  recall(input: MemoryRecallInput): Promise<unknown>;
  close(): Promise<void>;
}

export async function createLongMemoryProvider(options?: LongMemoryOptions): Promise<MemoryProvider> {
  const { createMemory } = await import('longmemory');
  const memory = await Promise.resolve(createMemory(options));

  return {
    ingest: async (input) => memory.ingest(input),
    recall: async (input) => memory.recall(input),
    close: async () => {
      await Promise.resolve(memory.close());
    },
  };
}
