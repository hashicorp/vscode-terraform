/**
 * Copyright IBM Corp. 2016, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import { assert } from 'chai';
import { createLongMemoryProvider } from '../../../providers/longmemory/memoryProvider';

suite('longmemory provider', function () {
  test('ingests and recalls memory with the optional dependency', async function () {
    const memory = await createLongMemoryProvider();

    try {
      const ingested = await memory.ingest({ user_id: 'alice', text: 'I prefer TypeScript' });
      assert.isOk(ingested);

      const result = await memory.recall({ text: 'What language?', mode: 'strict' });
      assert.isOk(result);
      assert.include(JSON.stringify(result), 'TypeScript');
    } finally {
      await memory.close();
    }
  });
});
