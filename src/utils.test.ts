import { describe, expect, it } from 'vitest';
import { createComplaintReference } from './utils';

describe('createComplaintReference', () => {
  it('creates a StudentWell complaint reference with the expected shape', () => {
    const reference = createComplaintReference(new Date('2026-12-10T10:00:00Z'));
    expect(reference).toMatch(/^SW-261210-[A-Z0-9]{4}$/);
  });
});
