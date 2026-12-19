import React from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { SankeyLink } from './SankeyLink';

it('applies the minimum to thin links without changing the path or reducing wide links', async () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  const render = async (
    width: number,
    minWidth: number | undefined,
    expected: number
  ) => {
    root.render(
      <svg>
        <SankeyLink
          source={{ title: 'From', x1: 10 }}
          target={{ title: 'To', x0: 90 }}
          y0={20}
          y1={40}
          value={1}
          width={width}
          minWidth={minWidth}
          animated={false}
          tooltip={null}
        />
      </svg>
    );
    await vi.waitFor(() => {
      expect(
        container.querySelector('path')?.getAttribute('stroke-width')
      ).toBe(String(expected));
    });
    return container.querySelector('path')?.getAttribute('d');
  };

  try {
    const d = await render(0.002, undefined, 1);
    expect(d).toBeTruthy();
    expect(await render(0.002, 8, 8)).toBe(d);
    expect(await render(0.002, 4, 4)).toBe(d);
    expect(await render(20, 4, 20)).toBe(d);
    expect(await render(0.5, 0, 0.5)).toBe(d);
    expect(await render(0.5, NaN, 1)).toBe(d);
  } finally {
    root.unmount();
  }
});
