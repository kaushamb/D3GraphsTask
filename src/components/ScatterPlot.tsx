import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import type { CampaignPoint } from '../types/charts'
import { useElementSize } from '../hooks/useElementSize'

export interface ScatterPlotProps { data: CampaignPoint[] }

export function ScatterPlot({ data }: ScatterPlotProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(containerRef)

  useEffect(() => {
    if (!svgRef.current || !tooltipRef.current || width < 300) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    const height = width < 640 ? 300 : 340
    const margin = { top: 16, right: 18, bottom: 48, left: 52 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom
    svg.attr('viewBox', `0 0 ${width} ${height}`).attr('aria-label', 'Advertising spend against revenue scatter plot')
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)
    const x = d3.scaleLinear().domain([0, d3.max(data, (d) => d.adSpend)! * 1.08]).nice().range([0, innerWidth])
    const y = d3.scaleLinear().domain([0, d3.max(data, (d) => d.revenue)! * 1.1]).nice().range([innerHeight, 0])
    const channels = Array.from(new Set(data.map((d) => d.channel)))
    const color = d3.scaleOrdinal<string>().domain(channels).range(['#4f46e5', '#ec4899', '#f59e0b', '#14b8a6'])

    g.append('g').call(d3.axisLeft(y).ticks(5).tickSize(-innerWidth).tickFormat((d) => `$${d}k`)).call((axis) => axis.select('.domain').remove())
    g.append('g').attr('transform', `translate(0,${innerHeight})`).call(d3.axisBottom(x).ticks(6).tickFormat((d) => `$${d}k`))
    g.append('text').attr('x', innerWidth / 2).attr('y', innerHeight + 39).attr('text-anchor', 'middle').attr('class', 'fill-slate-500 text-xs').text('Advertising spend (USD thousands)')
    g.append('text').attr('transform', 'rotate(-90)').attr('x', -innerHeight / 2).attr('y', -42).attr('text-anchor', 'middle').attr('class', 'fill-slate-500 text-xs').text('Revenue (USD thousands)')

    const tooltip = d3.select(tooltipRef.current)
    g.selectAll<SVGCircleElement, CampaignPoint>('circle').data(data, (d) => d.id).join('circle')
      .attr('cx', (d) => x(d.adSpend)).attr('cy', (d) => y(d.revenue)).attr('r', 6)
      .attr('fill', (d) => color(d.channel)).attr('fill-opacity', 0.88).attr('stroke', '#fff').attr('stroke-width', 2)
      .attr('tabindex', 0).attr('role', 'button')
      .attr('aria-label', (d) => `${d.id}, advertising ${d.adSpend} thousand dollars, revenue ${d.revenue} thousand dollars, ${d.channel}`)
      .on('mouseenter focus', function(event, d) {
        d3.select(this).attr('r', 9).attr('stroke', '#0f172a')
        tooltip.style('opacity', '1').html(`<strong>${d.id}</strong><br/>Ad spend: $${d.adSpend}k<br/>Revenue: $${d.revenue}k<br/>Channel: ${d.channel}`)
        const rect = containerRef.current?.getBoundingClientRect()
        const mouseX = 'clientX' in event ? event.clientX : 0
        const cx = mouseX ? mouseX - (rect?.left ?? 0) : x(d.adSpend) + margin.left
        tooltip.style('left', `${Math.min(width - 170, Math.max(8, cx - 75))}px`).style('top', `${Math.max(8, y(d.revenue) - 38)}px`)
      })
      .on('mouseleave blur', function() {
        d3.select(this).attr('r', 6).attr('stroke', '#fff')
        tooltip.style('opacity', '0')
      })

    return () => { svg.selectAll('*').remove(); tooltip.style('opacity', '0') }
  }, [data, width])

  const legend = [
    { name: 'Search', color: '#4f46e5' }, { name: 'Social', color: '#ec4899' },
    { name: 'Email', color: '#f59e0b' }, { name: 'Display', color: '#14b8a6' },
  ]

  return <div ref={containerRef} className="relative w-full">
    <svg ref={svgRef} className="h-[300px] w-full sm:h-[340px]" role="img" />
    <div ref={tooltipRef} className="pointer-events-none absolute z-20 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg opacity-0" />
    <div className="flex flex-wrap justify-center gap-4 px-2 pb-1" aria-label="Channel legend">
      {legend.map((item) => <div key={item.name} className="flex items-center gap-2 text-xs text-slate-600"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />{item.name}</div>)}
    </div>
  </div>
}
