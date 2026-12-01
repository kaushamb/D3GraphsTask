import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import type { TrafficPoint } from '../types/charts'
import { useElementSize } from '../hooks/useElementSize'

export interface DonutChartProps { data: TrafficPoint[] }

export function DonutChart({ data }: DonutChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(containerRef)

  useEffect(() => {
    if (!svgRef.current || !tooltipRef.current || width < 260) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    const height = 310
    const centerX = width / 2
    const radius = Math.min(width / 2 - 18, 112)
    svg.attr('viewBox', `0 0 ${width} ${height}`).attr('aria-label', 'Website traffic sources donut chart')
    const g = svg.append('g').attr('transform', `translate(${centerX},${height / 2})`)
    const color = d3.scaleOrdinal<string>().domain(data.map((d) => d.category)).range(['#4f46e5','#0ea5e9','#14b8a6','#f59e0b','#ef4444','#8b5cf6','#64748b'])
    const pie = d3.pie<TrafficPoint>().sort(null).value((d) => d.value)
    const arc = d3.arc<d3.PieArcDatum<TrafficPoint>>().innerRadius(radius * 0.58).outerRadius(radius)
    const labelArc = d3.arc<d3.PieArcDatum<TrafficPoint>>().innerRadius(radius * 0.78).outerRadius(radius * 0.78)
    const total = d3.sum(data, (d) => d.value)
    const tooltip = d3.select(tooltipRef.current)

    g.selectAll<SVGPathElement, d3.PieArcDatum<TrafficPoint>>('path.segment').data(pie(data), (d) => d.data.category).join('path').attr('class', 'segment')
      .attr('d', arc).attr('fill', (d) => color(d.data.category)).attr('stroke', '#fff').attr('stroke-width', 2)
      .attr('tabindex', 0).attr('role', 'button').attr('aria-label', (d) => `${d.data.category}: ${d.data.value} percent`)
      .on('mouseenter focus', function(event, d) {
        d3.select(this).attr('opacity', 0.82)
        tooltip.style('opacity', '1').html(`<strong>${d.data.category}</strong><br/>Value: ${d.data.value}<br/>Share: ${(d.data.value / total * 100).toFixed(1)}%`)
        const rect = containerRef.current?.getBoundingClientRect()
        const mouseX = 'clientX' in event ? event.clientX : 0
        const cx = mouseX ? mouseX - (rect?.left ?? 0) : centerX
        tooltip.style('left', `${Math.min(width - 150, Math.max(8, cx - 65))}px`).style('top', '8px')
      }).on('mouseleave blur', function() { d3.select(this).attr('opacity', 1); tooltip.style('opacity', '0') })

    g.selectAll<SVGTextElement, d3.PieArcDatum<TrafficPoint>>('text.segment-label').data(pie(data).filter((d) => d.data.value >= 8), (d) => d.data.category).join('text').attr('class', 'segment-label fill-white text-[11px] font-bold')
      .attr('transform', (d) => `translate(${labelArc.centroid(d)})`).attr('text-anchor', 'middle').attr('dy', '.35em').text((d) => `${d.data.value}%`)

    g.append('text').attr('text-anchor', 'middle').attr('y', -4).attr('class', 'fill-slate-900 text-2xl font-bold').text(`${total}%`)
    g.append('text').attr('text-anchor', 'middle').attr('y', 18).attr('class', 'fill-slate-500 text-xs').text('of traffic')

    const legend = svg.append('g').attr('transform', `translate(${Math.max(8, width - 174)},${height - 54})`)
    data.forEach((d, i) => {
      const row = legend.append('g').attr('transform', `translate(0,${i * 0})`).attr('class', 'hidden')
      row.append('text').text(d.category)
    })

    return () => { svg.selectAll('*').remove(); tooltip.style('opacity', '0') }
  }, [data, width])

  return <div ref={containerRef} className="relative w-full">
    <svg ref={svgRef} className="h-[310px] w-full" role="img" />
    <div ref={tooltipRef} className="pointer-events-none absolute z-20 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg opacity-0" />
    <div className="grid grid-cols-2 gap-x-3 gap-y-2 px-2 pb-1 sm:grid-cols-4" aria-label="Traffic source legend">
      {data.map((d, i) => <div key={d.category} className="flex items-center gap-2 text-xs text-slate-600"><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: ['#4f46e5','#0ea5e9','#14b8a6','#f59e0b','#ef4444','#8b5cf6','#64748b'][i] }} /><span>{d.category}</span></div>)}
    </div>
  </div>
}
