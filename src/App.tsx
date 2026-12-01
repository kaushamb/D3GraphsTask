import { BarChart } from './components/BarChart'
import { ChartCard } from './components/ChartCard'
import { DonutChart } from './components/DonutChart'
import { LineChart } from './components/LineChart'
import { ScatterPlot } from './components/ScatterPlot'
import { TidyTree } from './components/TidyTree'
import { campaignData, companyData, revenueData, salesData, trafficData } from './data/datasets'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Analytics workspace</p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Business performance</h1>
            <p className="mt-1 text-sm text-slate-500">Five views across revenue, sales, traffic, organization, and campaigns.</p>
          </div>
          <div className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm">FY 2025 · Live data</div>
        </header>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <ChartCard title="Monthly revenue" description="Revenue in USD thousands" className="xl:col-span-8"><LineChart data={revenueData} /></ChartCard>
          <ChartCard title="Traffic sources" description="Share of website acquisition" className="xl:col-span-4"><DonutChart data={trafficData} /></ChartCard>
          <ChartCard title="Sales by category" description="Units sold by product category" className="xl:col-span-7"><BarChart data={salesData} /></ChartCard>
          <ChartCard title="Campaign performance" description="Advertising spend and revenue by channel" className="xl:col-span-5"><ScatterPlot data={campaignData} /></ChartCard>
          <ChartCard title="Company structure" description="Click a department or branch to collapse or expand" className="xl:col-span-12"><TidyTree data={companyData} /></ChartCard>
        </div>
      </div>
    </main>
  )
}

export default App
