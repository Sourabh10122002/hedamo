'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StatsCard from '@/components/dashboard/StatsCard'
import RadialProgressChart from '@/components/charts/RadialProgressChart'
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Calendar,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react'

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d')
  const [isLoading, setIsLoading] = useState(false)

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1000)
  }

  const analyticsData = {
    totalProducts: 156,
    avgTransparencyScore: 78,
    topCategory: 'Skincare',
    monthlyGrowth: 12.5,
    scoreDistribution: [
      { range: '90-100', count: 23, percentage: 14.7 },
      { range: '80-89', count: 45, percentage: 28.8 },
      { range: '70-79', count: 52, percentage: 33.3 },
      { range: '60-69', count: 28, percentage: 17.9 },
      { range: '0-59', count: 8, percentage: 5.1 }
    ],
    categoryBreakdown: [
      { name: 'Skincare', count: 45, score: 82 },
      { name: 'Haircare', count: 32, score: 75 },
      { name: 'Makeup', count: 28, score: 71 },
      { name: 'Supplements', count: 25, score: 85 },
      { name: 'Personal Care', count: 26, score: 73 }
    ],
    monthlyTrends: [
      { month: 'Jan', products: 12, avgScore: 72 },
      { month: 'Feb', products: 18, avgScore: 74 },
      { month: 'Mar', products: 22, avgScore: 76 },
      { month: 'Apr', products: 28, avgScore: 78 },
      { month: 'May', products: 35, avgScore: 79 },
      { month: 'Jun', products: 41, avgScore: 78 }
    ]
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Comprehensive insights into your product transparency data
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Products"
            value={analyticsData.totalProducts.toString()}
            change={{ value: analyticsData.monthlyGrowth, type: 'increase' }}
            icon={BarChart3}
          />
          <StatsCard
            title="Avg Transparency Score"
            value={`${analyticsData.avgTransparencyScore}%`}
            change={{ value: 3.2, type: 'increase' }}
            icon={TrendingUp}
          />
          <StatsCard
            title="Top Category"
            value={analyticsData.topCategory}
            icon={PieChart}
          />
          <StatsCard
            title="Monthly Growth"
            value={`+${analyticsData.monthlyGrowth}%`}
            change={{ value: 8.3, type: 'increase' }}
            icon={Calendar}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Distribution */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Score Distribution</h3>
              <PieChart className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="space-y-4">
              {analyticsData.scoreDistribution.map((item, index) => (
                <div key={item.range} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-green-500' :
                        index === 1 ? 'bg-blue-500' :
                        index === 2 ? 'bg-yellow-500' :
                        index === 3 ? 'bg-orange-500' : 'bg-red-500'
                      }`}
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{item.range}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{item.count}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Average Score Gauge */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Average Transparency Score</h3>
              <BarChart3 className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="flex justify-center">
              <RadialProgressChart score={analyticsData.avgTransparencyScore} size={200} />
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Category Performance</h3>
            <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Category</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Products</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Avg Score</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Performance</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.categoryBreakdown.map((category) => (
                  <tr key={category.name} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{category.name}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{category.count}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        category.score >= 80 ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        category.score >= 70 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {category.score}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        {category.score >= analyticsData.avgTransparencyScore ? (
                          <TrendingUp className="w-4 h-4 text-green-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Monthly Trends</h3>
            <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {analyticsData.monthlyTrends.map((month) => (
              <div key={month.month} className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">{month.month}</div>
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{month.products}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">products</div>
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-2">{month.avgScore}%</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">avg score</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}