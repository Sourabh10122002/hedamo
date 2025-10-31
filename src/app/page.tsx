'use client'

import { useEffect, useState } from 'react'
import { Package, TrendingUp, AlertTriangle, Clock } from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StatsCard from '@/components/dashboard/StatsCard'
import RadialProgressChart from '@/components/charts/RadialProgressChart'
import { fetchDashboardStats, fetchProducts } from '@/data/mockData'
import { DashboardStats, Product } from '@/types'
import { getScoreColor, getScoreBgColor } from '@/lib/utils'

export default function Home() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentProducts, setRecentProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsData, productsData] = await Promise.all([
          fetchDashboardStats(),
          fetchProducts()
        ])
        setStats(statsData)
        setRecentProducts(productsData.slice(0, 5)) // Get 5 most recent products
      } catch (error) {
        console.error('Error loading dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Welcome back! Here's an overview of your product transparency metrics.
          </p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Products"
              value={stats.totalProducts}
              icon={Package}
              color="blue"
              change={{ value: 12, type: 'increase' }}
            />
            <StatsCard
              title="Average Score"
              value={`${stats.averageScore}/100`}
              icon={TrendingUp}
              color="green"
              change={{ value: 8, type: 'increase' }}
            />
            <StatsCard
              title="Flagged Products"
              value={stats.flaggedProducts}
              icon={AlertTriangle}
              color="red"
              change={{ value: 3, type: 'decrease' }}
            />
            <StatsCard
              title="Pending Reviews"
              value={stats.pendingReviews}
              icon={Clock}
              color="yellow"
            />
          </div>
        )}

        {/* Recent Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8 transition-colors duration-300">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 text-center">
              Average Transparency Score
            </h2>
            <div className="flex items-center justify-center py-4">
              <RadialProgressChart 
                score={stats?.averageScore || 0} 
                size={220}
                strokeWidth={16}
              />
            </div>
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your products have an average transparency score of{' '}
                <span className="font-semibold text-lg">{stats?.averageScore}/100</span>
              </p>
            </div>
          </div>

          {/* Recent Products List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Products
            </h2>
            <div className="space-y-3">
              {recentProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">{product.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreBgColor(product.score)} ${getScoreColor(product.score)}`}>
                      {product.score}/100
                    </span>
                    <div className="w-2 h-2 rounded-full bg-green-400 dark:bg-green-500"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
