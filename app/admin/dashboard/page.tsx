import Header from "@/components/header"
import MetricCard from "@/components/metric-card"
import { BarChart3 } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header isAuthenticated={true} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <BarChart3 className="h-6 w-6 text-primary-action" />
            <h1 className="text-3xl font-bold text-primary-text">Persona Dashboard</h1>
          </div>
          <p className="text-slate-600">Monitor your personas' performance and engagement metrics.</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <MetricCard title="Total Conversations (Last 7 Days)" value="1,247" subtitle="↑ 12% from last week" />
          <MetricCard title="Total Messages (Last 7 Days)" value="8,932" subtitle="↑ 8% from last week" />
          <MetricCard title="Average Conversation Length" value="14.2" subtitle="messages per conversation" />
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard title="Active Users Today" value="342" subtitle="Currently online: 28" />
          <MetricCard title="Most Popular Persona" value="Σωκράτης" subtitle="1,847 conversations" />
          <MetricCard title="Average Response Time" value="1.3s" subtitle="↓ 0.2s from yesterday" />
          <MetricCard title="User Satisfaction" value="4.8/5" subtitle="Based on 156 ratings" />
        </div>

        {/* Placeholder for future charts/tables */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-primary-text mb-4">Detailed Analytics</h2>
          <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center">
            <p className="text-slate-500">Charts and detailed analytics will be displayed here</p>
          </div>
        </div>
      </main>
    </div>
  )
}
