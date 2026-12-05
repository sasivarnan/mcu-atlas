import { select } from 'd3-selection';
import 'd3-transition';

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function createMapMotion(diagram: HTMLElement) {
  const links = select(diagram).selectAll<SVGPathElement, undefined>('path[data-map-from]');
  const pins = diagram.querySelectorAll<HTMLButtonElement>('[data-map-node]');
  const pinKeys = new Set(Array.from(pins, pin => pin.dataset.mapNode));
  const endpoints = (path: SVGPathElement) => [path.dataset.mapFrom!, path.dataset.mapTo!];
  const traces = links.clone()
    .datum(function () { return endpoints(this); })
    .classed('map-link', false)
    .classed('map-trace', true)
    .attr('data-map-from', null)
    .attr('data-map-to', null)
    .attr('pathLength', 1)
    .attr('stroke-dasharray', '1 1')
    .attr('opacity', 0);
  let currentKey: string | undefined;

  function highlight(key?: string, replay = false) {
    const active = pinKeys.has(key) ? key : undefined;
    if (active === currentKey && !replay) return;
    currentKey = active;
    const related = new Set<string>();
    const isConnected = (path: SVGPathElement) => Boolean(active && endpoints(path).includes(active));

    links.each(function () {
      if (isConnected(this)) for (const endpoint of endpoints(this)) related.add(endpoint);
    });
    for (const pin of pins) {
      if (active) pin.dataset.relevant = String(related.has(pin.dataset.mapNode!));
      else delete pin.dataset.relevant;
    }

    links.interrupt('emphasis')
      .attr('data-active', function () { return active ? String(isConnected(this)) : null; });
    if (reducedMotion.matches) {
      links.style('stroke-opacity', null).style('stroke-width', null);
    } else {
      links.transition('emphasis').duration(190)
        .style('stroke-opacity', function () { return !active ? .53 : isConnected(this) ? .87 : .17; })
        .style('stroke-width', function () { return isConnected(this) ? '2.3px' : '1.7px'; });
    }

    traces.interrupt('trace').attr('opacity', 0);
    if (!active || reducedMotion.matches) return;
    traces.filter(ends => ends.includes(active))
      .attr('stroke-dashoffset', ([from]) => active === from ? 1 : -1)
      .attr('opacity', .94)
      .transition('trace').duration(360).attr('stroke-dashoffset', 0)
      .transition().duration(160).attr('opacity', 0);
  }

  reducedMotion.addEventListener('change', () => highlight(currentKey, true));
  return highlight;
}
