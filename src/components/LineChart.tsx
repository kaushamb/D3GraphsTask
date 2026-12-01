import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import type { RevenuePoint } from '../types/charts'
import { useElementSize } from '../hooks/useElementSize'

export interface LineChartProps { data: RevenuePoint[] }

export function LineChart({ data }: LineChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(containerRef)

  useEffect(() => {
    if (!svgRef.current || !tooltipRef.current || width < 300) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    const height = width < 640 ? 300 : 340
    const margin = { top: 16, right: 18, bottom: 44, left: width < 640 ? 48 : 58 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom
    const parsed = data.map((d) => ({ ...d, dateValue: d3.timeParse('%Y-%m-%d')(d.date) as Date }))
    svg.attr('viewBox', `0 0 ${width} ${height}`).attr('aria-label', 'Monthly revenue time series')
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)
    const x = d3.scaleTime().domain(d3.extent(parsed, (d) => d.dateValue) as [Date, Date]).range([0, innerWidth])
    const y = d3.scaleLinear().domain([0, d3.max(parsed, (d) => d.revenue) as number * 1.12]).nice().range([innerHeight, 0])

    g.append('g').attr('class', 'grid').attr('transform', `translate(0,${innerHeight})`).call(d3.axisBottom(x).tickValues([]).tickSize(-innerHeight)).call((axis) => axis.select('.domain').remove())
    g.append('g').attr('class', 'grid').call(d3.axisLeft(y).ticks(5).tickSize(-innerWidth).tickFormat(() => '')).call((axis) => axis.select('.domain').remove())
    g.append('g').attr('transform', `translate(0,${innerHeight})`).call(d3.axisBottom(x).ticks(width < 640 ? 6 : 12).tickFormat((value) => d3.timeFormat('%b')(value as Date)))
    g.append('g').call(d3.axisLeft(y).ticks(5).tickFormat((d) => `$${d}k`))

    g.append('text').attr('x', innerWidth / 2).attr('y', innerHeight + 39).attr('text-anchor', 'middle').attr('class', 'fill-slate-500 text-xs').text('Month')

    const line = d3.line<(typeof parsed)[number]>().x((d) => x(d.dateValue)).y((d) => y(d.revenue)).curve(d3.curveMonotoneX)
    g.append('path').datum(parsed).attr('fill', 'none').attr('stroke', '#4f46e5').attr('stroke-width', 3).attr('d', line)

    const tooltip = d3.select(tooltipRef.current)
    g.selectAll<SVGCircleElement, (typeof parsed)[number]>('circle').data(parsed, (d) => d.date).join('circle')
      .attr('cx', (d) => x(d.dateValue)).attr('cy', (d) => y(d.revenue)).attr('r', 4).attr('fill', '#fff').attr('stroke', '#4f46e5').attr('stroke-width', 2)
      .attr('tabindex', 0).attr('role', 'button').attr('aria-label', (d) => `${d3.timeFormat('%B %Y')(d.dateValue)}: $${d.revenue} thousand revenue`)
      .on('mouseenter focus', function(event, d) {
        d3.select(this).attr('r', 7).attr('fill', '#4f46e5')
        tooltip.style('opacity', '1').html(`<strong>${d3.timeFormat('%B %Y')(d.dateValue)}</strong><br/>Revenue: $${d.revenue}k`)
        const rect = containerRef.current?.getBoundingClientRect()
        const mouseX = 'clientX' in event ? event.clientX : 0
        const mouseY = 'clientY' in event ? event.clientY : 0
        const point = rect ? { x: mouseX - rect.left || x(d.dateValue) + margin.left, y: mouseY - rect.top || y(d.revenue) + margin.top } : { x: 0, y: 0 }
        tooltip.style('left', `${Math.min(width - 140, Math.max(8, point.x + 10))}px`).style('top', `${Math.max(8, point.y - 66)}px`)
      }).on('mouseleave blur', function() { d3.select(this).attr('r', 4).attr('fill', '#fff'); tooltip.style('opacity', '0') })

    return () => { svg.selectAll('*').remove(); tooltip.style('opacity', '0') }
  }, [data, width])

  return <div ref={containerRef} className="relative h-[300px] w-full sm:h-[340px]"><svg ref={svgRef} className="h-full w-full overflow-visible" role="img" /><div ref={tooltipRef} className="pointer-events-none absolute z-20 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg opacity-0" /></div>
}
