'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  Eye,
  Share2,
  BarChart3,
  PieChart,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState('transparency')
  const [dateRange, setDateRange] = useState('30d')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateReport = () => {
    setIsGenerating(true)
    setTimeout(() => setIsGenerating(false), 2000)
  }

  const reports = [
    {
      id: 'transparency',
      name: 'Transparency Score Report',
      description: 'Comprehensive analysis of product transparency scores',
      icon: BarChart3,
      lastGenerated: '2024-01-15',
      status: 'ready',
      size: '2.4 MB'
    },
    {
      id: 'category',
      name: 'Category Performance Report',
      description: 'Performance breakdown by product categories',
      icon: PieChart,
      lastGenerated: '2024-01-14',
      status: 'ready',
      size: '1.8 MB'
    },
    {
      id: 'trends',
      name: 'Market Trends Analysis',
      description: 'Industry trends and competitive analysis',
      icon: TrendingUp,
      lastGenerated: '2024-01-13',
      status: 'generating',
      size: '3.1 MB'
    },
    {
      id: 'compliance',
      name: 'Compliance Report',
      description: 'Regulatory compliance and certification status',
      icon: CheckCircle,
      lastGenerated: '2024-01-12',
      status: 'ready',
      size: '1.2 MB'
    }
  ]

  const recentReports = [
    {
      name: 'Q4 2023 Transparency Report',
      type: 'Quarterly',
      generated: '2024-01-01',
      downloads: 45,
      status: 'published'
    },
    {
      name: 'December Category Analysis',
      type: 'Monthly',
      generated: '2023-12-31',
      downloads: 23,
      status: 'published'
    },
    {
      name: 'Year-End Compliance Report',
      type: 'Annual',
      generated: '2023-12-30',
      downloads: 67,
      status: 'published'
    },
    {
      name: 'Holiday Season Performance',
      type: 'Custom',
      generated: '2023-12-28',
      downloads: 12,
      status: 'draft'
    }
  ]

  const reportMetrics = {
    transparency: {
      totalProducts: 156,
      avgScore: 78,
      topCategory: 'Skincare (82%)',
      improvement: '+5.2%',
      charts: ['Score Distribution', 'Category Breakdown', 'Monthly Trends']
    },
    category: {
      categories: 5,
      topPerformer: 'Supplements',
      lowestScore: 'Makeup (71%)',
      growth: '+12.3%',
      charts: ['Performance Comparison', 'Growth Trends', 'Market Share']
    },
    trends: {
      trendingUp: 'Clean Beauty',
      marketGrowth: '+23%',
      opportunities: 8,
      threats: 2,
      charts: ['Market Analysis', 'Competitive Landscape', 'Future Projections']
    },
    compliance: {
      compliantProducts: 142,
      pendingCerts: 8,
      expiringSoon: 6,
      riskLevel: 'Low',
      charts: ['Compliance Status', 'Certification Timeline', 'Risk Assessment']
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <FileText className="w-7 h-7 text-blue-600" />
              <span>Reports</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Generate and manage comprehensive reports for your products
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button
              onClick={handleGenerateReport}
              disabled={isGenerating}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{isGenerating ? 'Generating...' : 'Generate Report'}</span>
            </button>
          </div>
        </div>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reports.map((report) => (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`cursor-pointer border rounded-xl p-6 transition-all hover:shadow-md ${
                selectedReport === report.id
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${
                  selectedReport === report.id
                    ? 'bg-blue-100 dark:bg-blue-900/30'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  <report.icon className={`w-5 h-5 ${
                    selectedReport === report.id
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-400'
                  }`} />
                </div>
                <div className="flex items-center space-x-1">
                  {report.status === 'ready' && <CheckCircle className="w-4 h-4 text-green-500" />}
                  {report.status === 'generating' && <Clock className="w-4 h-4 text-yellow-500 animate-pulse" />}
                </div>
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">{report.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{report.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>Last: {report.lastGenerated}</span>
                <span>{report.size}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Report Preview */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {reports.find(r => r.id === selectedReport)?.name} Preview
            </h2>
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>

          {/* Report Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            {selectedReport === 'transparency' && (
              <>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">156</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Products</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">78%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Avg Score</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">Skincare (82%)</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Top Category</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">+5.2%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Improvement</div>
                </div>
              </>
            )}

            {selectedReport === 'category' && (
              <>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">5</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Categories</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">Supplements</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Top Performer</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">Makeup (71%)</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Needs Attention</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">+12.3%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Growth</div>
                </div>
              </>
            )}

            {selectedReport === 'trends' && (
              <>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">Clean Beauty</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Trending Up</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">+23%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Market Growth</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">8</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Opportunities</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">2</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Threats</div>
                </div>
              </>
            )}

            {selectedReport === 'compliance' && (
              <>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">142</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Compliant</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">8</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">6</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Expiring Soon</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-lg font-bold text-green-600 dark:text-green-400">Low</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Risk Level</div>
                </div>
              </>
            )}
          </div>

          {/* Chart Placeholders with Unsplash Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {selectedReport === 'transparency' && [
              { name: 'Score Distribution', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center' },
              { name: 'Category Breakdown', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&crop=center' },
              { name: 'Monthly Trends', image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=200&fit=crop&crop=center' }
            ].map((chart, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <div className="relative">
                  <img 
                    src={chart.image} 
                    alt={chart.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black-600 bg-opacity-40 flex items-center justify-center">
                    <h4 className="font-semibold text-white text-center px-2">{chart.name}</h4>
                  </div>
                </div>
              </div>
            ))}
            {selectedReport === 'category' && [
              { name: 'Performance Comparison', image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop&crop=center' },
              { name: 'Growth Trends', image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=200&fit=crop&crop=center' },
              { name: 'Market Share', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop&crop=center' }
            ].map((chart, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <div className="relative">
                  <img 
                    src={chart.image} 
                    alt={chart.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black-600 bg-opacity-40 flex items-center justify-center">
                    <h4 className="font-semibold text-white text-center px-2">{chart.name}</h4>
                  </div>
                </div>
              </div>
            ))}
            {selectedReport === 'trends' && [
              { name: 'Market Analysis', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop&crop=center' },
              { name: 'Competitive Landscape', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=200&fit=crop&crop=center' },
              { name: 'Future Projections', image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=200&fit=crop&crop=center' }
            ].map((chart, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <div className="relative">
                  <img 
                    src={chart.image} 
                    alt={chart.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black-600 bg-opacity-40 flex items-center justify-center">
                    <h4 className="font-semibold text-white text-center px-2">{chart.name}</h4>
                  </div>
                </div>
              </div>
            ))}
            {selectedReport === 'compliance' && [
              { name: 'Compliance Status', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=200&fit=crop&crop=center' },
              { name: 'Certification Timeline', image: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=400&h=200&fit=crop&crop=center' },
              { name: 'Risk Assessment', image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=200&fit=crop&crop=center' }
            ].map((chart, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <div className="relative">
                  <img 
                    src={chart.image} 
                    alt={chart.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black-600 bg-opacity-40 flex items-center justify-center">
                    <h4 className="font-semibold text-white text-center px-2">{chart.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Reports</h2>
            <button className="flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
              <span>View All</span>
              <Filter className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Report Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Generated</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Downloads</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((report, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{report.name}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{report.type}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{report.generated}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{report.downloads}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        report.status === 'published' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                      }`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}