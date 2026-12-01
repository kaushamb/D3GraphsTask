import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import type { CompanyNode } from '../types/charts'
import { useElementSize } from '../hooks/useElementSize'

export interface TidyTreeProps { data: CompanyNode }

export function TidyTree({ data }: TidyTreeProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set())
  const { width } = useElementSize(containerRef)

  useEffect(() => {
    if (!svgRef.current || width < 300) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    const height = width < 640 ? 360 : 390
    const margin = { top: 30, right: 110, bottom: 30, left: 95 }
    svg.attr('viewBox', `0 0 ${width} ${height}`).attr('aria-label', 'Expandable company organization tree')

    const root = d3.hierarchy<CompanyNode>(data, (d) => collapsed.has(d.name) ? undefined : d.children)
    d3.tree<CompanyNode>().size([height - margin.top - margin.bottom, width - margin.left - margin.right])(root)

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)
    g.selectAll<SVGPathElement, d3.HierarchyPointLink<CompanyNode>>('path.link')
      .data(root.links(), (d) => `${d.source.data.name}-${d.target.data.name}`)
      .join('path').attr('class', 'link')
      .attr('fill', 'none').attr('stroke', '#94a3b8').attr('stroke-width', 1.5)
      .attr('d', (d) => {
        const sourceX = d.source.x ?? 0
        const sourceY = d.source.y ?? 0
        const targetX = d.target.x ?? 0
        const targetY = d.target.y ?? 0
        const midpoint = (sourceY + targetY) / 2
        return `M${sourceY},${sourceX} C${midpoint},${sourceX} ${midpoint},${targetX} ${targetY},${targetX}`
      })

    const nodes = g.selectAll<SVGGElement, d3.HierarchyPointNode<CompanyNode>>('g.node').data(root.descendants(), (d) => d.data.name).join('g').attr('class', 'node')
      .attr('transform', (d) => `translate(${d.y},${d.x})`).attr('tabindex', 0).attr('role', 'button')
      .attr('aria-label', (d) => `${d.data.name}${d.children || d.data.children?.length ? ', press Enter to collapse or expand' : ', leaf node'}`)

    nodes.append('circle').attr('r', (d) => d.children || d.data.children?.length ? 6 : 5).attr('fill', (d) => d.children || d.data.children?.length ? '#4f46e5' : '#fff').attr('stroke', '#4f46e5').attr('stroke-width', 2)
    nodes.append('text').attr('dx', (d) => d.children || d.data.children?.length ? -11 : 11).attr('dy', '.35em').attr('text-anchor', (d) => d.children || d.data.children?.length ? 'end' : 'start').attr('class', 'fill-slate-700 text-[11px] font-medium').text((d) => d.data.name)

    nodes.filter((d) => d.data.children !== undefined).on('click', (_, d) => {
      setCollapsed((previous) => {
        const next = new Set(previous)
        if (next.has(d.data.name)) next.delete(d.data.name)
        else next.add(d.data.name)
        return next
      })
    }).on('keydown', (event: globalThis.KeyboardEvent, d) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setCollapsed((previous) => {
          const next = new Set(previous)
          if (next.has(d.data.name)) next.delete(d.data.name)
          else next.add(d.data.name)
          return next
        })
      }
    })

    return () => { svg.selectAll('*').remove() }
  }, [data, width, collapsed])

  return <div ref={containerRef} className="w-full"><svg ref={svgRef} className="h-[360px] w-full sm:h-[390px]" role="img" /></div>
}
