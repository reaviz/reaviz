import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { scaleLinear } from 'd3-scale';
import { describe, expect, it } from 'vitest';
import { LinearXAxis } from './LinearXAxis';
import { LinearYAxis } from './LinearYAxis';
import { LinearAxisTickSeries } from './LinearAxisTickSeries';

const scale = scaleLinear().domain([0, 10]).range([0, 160]);
const tickSeries = <LinearAxisTickSeries line={null} label={null} />;

describe('linear axis titles', () => {
  it('renders titles for both axes', () => {
    const markup = renderToStaticMarkup(
      <svg>
        <LinearXAxis
          width={160}
          height={100}
          scale={scale}
          axisLine={null}
          tickSeries={tickSeries}
          title="Days"
        />
        <LinearYAxis
          width={160}
          height={100}
          scale={scale}
          axisLine={null}
          tickSeries={tickSeries}
          title="CPU load"
        />
      </svg>
    );

    expect(markup).toContain('>Days</text>');
    expect(markup).toContain('>CPU load</text>');
  });

  it('does not render an extra title when omitted', () => {
    const markup = renderToStaticMarkup(
      <svg>
        <LinearXAxis
          width={160}
          height={100}
          scale={scale}
          axisLine={null}
          tickSeries={tickSeries}
        />
      </svg>
    );

    expect(markup).not.toContain('reaviz-axis-title');
  });
});
