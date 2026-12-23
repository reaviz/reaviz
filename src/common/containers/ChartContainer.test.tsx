import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, it, expect, vi } from 'vitest';
import * as reaviz from '@/index';

// The svg only renders once the container has been measured
vi.mock('@/common/utils/useResizeObserver', () => ({
  useResizeObserver: () => [null, { width: 200, height: 200 }]
}));

// Use the real container, but leave out the contents of the charts
vi.mock('./ChartContainer', async (importActual) => {
  const { ChartContainer } = await importActual<typeof reaviz>();
  return {
    ChartContainer: (props) => (
      <ChartContainer {...props}>{() => null}</ChartContainer>
    )
  };
});

// Every exported chart that renders a ChartContainer
const charts = Object.keys(reaviz).filter((name) =>
  /^(?!use).*(Chart|Gauge|[Mm]ap|Plot|Sankey|Diagram|Cloud)$/.test(name)
);

describe('ChartContainer', () => {
  it.each(charts)('should only label the svg of %s', (name) => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    const Chart = reaviz[name];
    const data = { data: [], nodes: [], links: [], series: <g /> };
    const labels = { 'aria-label': 'Sales', 'aria-labelledby': 'heading' };
    const host = document.createElement('div');
    act(() => createRoot(host).render(<Chart {...data} {...labels} />));

    const svg = host.querySelector('svg');
    expect(svg.getAttribute('aria-label')).toBe('Sales');
    expect(svg.getAttribute('aria-labelledby')).toBe('heading');
    expect([...host.querySelectorAll('[aria-label]')]).toEqual([svg]);
  });
});
