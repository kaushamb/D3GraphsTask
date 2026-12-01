import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import type { SalesPoint } from '../types/charts'
import { useElementSize } from '../hooks/useElementSize'

export interface BarChartProps { data: SalesPoint[] }

export function BarChart({ data }: BarChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(containerRef)

  useEffect(() => {
    if (!svgRef.current || !tooltipRef.current || width < 300) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    const height = width < 640 ? 340 : 380
    const margin = { top: 24, right: 12, bottom: 64, left: 48 }
    const iw = width - margin.left - margin.right
    const ih = height - margin.top - margin.bottom
    svg.attr('viewBox', `0 0 ${width} ${height}`).attr('aria-label', 'Sales by product category')
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)
    const x = d3.scaleBand().domain(data.map((d) => d.category)).range([0, iw]).padding(width < 640 ? 0.18 : 0.26)
    const y = d3.scaleLinear().domain([0, d3.max(data, (d) => d.sales) as number * 1.12]).nice().range([ih, 0])

    g.append('g').call(d3.axisLeft(y).ticks(5).tickSize(-iw).tickFormat((d) => String(d))).call((axis) => axis.select('.domain').remove())
    g.append('g').attr('transform', `translate(0,${ih})`).call(d3.axisBottom(x)).selectAll('text').attr('transform', 'rotate(-38)').attr('text-anchor', 'end').attr('dx', '-.4em').attr('dy', '.15em')

    const tooltip = d3.select(tooltipRef.current)
    g.selectAll<SVGRectElement, SalesPoint>('rect').data(data, (d) => d.category).join('rect')
      .attr('x', (d) => x(d.category) as number).attr('width', x.bandwidth()).attr('y', ih).attr('height', 0).attr('rx', 4).attr('fill', '#6366f1')
      .attr('tabindex', 0).attr('role', 'button').attr('aria-label', (d) => `${d.category}: ${d.sales} units`)
      .on('mouseenter focus', function(event, d) {
        d3.select(this).attr('fill', '#312e81')
        tooltip.style('opacity', '1').html(`<strong>${d.category}</strong><br/>${d.sales} units`)
        const rect = containerRef.current?.getBoundingClientRect()
        const mouseX = 'clientX' in event ? event.clientX : 0
        const cx = rect ? (mouseX - rect.left) : (x(d.category) as number + margin.left + x.bandwidth() / 2)
        tooltip.style('left', `${Math.min(width - 130, Math.max(8, cx - 55))}px`).style('top', `${Math.max(8, y(d.sales) - 52)}px`)
      }).on('mouseleave blur', function() { d3.select(this).attr('fill', '#6366f1'); tooltip.style('opacity', '0') })
      .attr('y', (d) => y(d.sales)).attr('height', (d) => ih - y(d.sales))

    g.selectAll<SVGTextElement, SalesPoint>('text.value').data(data, (d) => d.category).join('text').attr('class', 'value fill-slate-700 text-[10px] font-semibold')
      .attr('x', (d) => (x(d.category) as number) + x.bandwidth() / 2).attr('y', (d) => y(d.sales) - 7).attr('text-anchor', 'middle').text((d) => d.sales)

    return () => { svg.selectAll('*').remove(); tooltip.style('opacity', '0') }
  }, [data, width])

  return <div ref={containerRef} className="relative h-[340px] w-full sm:h-[380px]"><svg ref={svgRef} className="h-full w-full overflow-visible" role="img" /><div ref={tooltipRef} className="pointer-events-none absolute z-20 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg opacity-0" /></div>
}
