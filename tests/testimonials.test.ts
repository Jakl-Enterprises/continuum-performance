import { describe, expect, it } from 'vitest';
import { testimonials } from '../src/content/site';

// The front page shows one sentence per featured client: it must be their exact
// words, taken from the full quote on /testimonials/.
describe('testimonials', () => {
  it('every highlight is an exact sentence from that client’s quote', () => {
    for (const t of testimonials) expect(t.quote.join(' ')).toContain(t.highlight);
  });

  it('the front page features three clients', () => {
    expect(testimonials.filter((t) => t.featured)).toHaveLength(3);
  });
});
