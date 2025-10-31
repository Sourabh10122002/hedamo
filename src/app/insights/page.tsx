'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { 
  Lightbulb, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Brain,
  Sparkles,
  Target,
  Zap,
  ArrowRight,
  RefreshCw
} from 'lucide-react'

export default function InsightsPage() {
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateInsights = () => {
    setIsGenerating(true)
    setTimeout(() => setIsGenerating(false), 2000)
  }

  const insights = {
    recommendations: [
      {
        id: 1,
        type: 'improvement',
        priority: 'high',
        title: 'Increase Ingredient Transparency',
        description: 'Products with detailed ingredient sourcing information score 23% higher on average.',
        impact: '+15 points',
        category: 'Skincare',
        action: 'Add supplier certifications for top 5 ingredients',
        icon: TrendingUp,
        color: 'green'
      },
      {
        id: 2,
        type: 'warning',
        priority: 'medium',
        title: 'Missing Certification Data',
        description: '12 products lack organic certification details, affecting their transparency scores.',
        impact: '-8 points',
        category: 'Supplements',
        action: 'Upload certification documents',
        icon: AlertTriangle,
        color: 'yellow'
      },
      {
        id: 3,
        type: 'opportunity',
        priority: 'high',
        title: 'Leverage Clean Beauty Trend',
        description: 'Clean beauty products in your portfolio show 31% higher consumer engagement.',
        impact: '+20 points',
        category: 'Makeup',
        action: 'Highlight clean formulations',
        icon: Sparkles,
        color: 'blue'
      }
    ],
    trends: [
      {
        trend: 'Sustainable Packaging',
        growth: '+45%',
        description: 'Consumer interest in eco-friendly packaging has increased significantly',
        recommendation: 'Consider highlighting recyclable packaging materials'
      },
      {
        trend: 'Ingredient Transparency',
        growth: '+38%',
        description: 'Detailed ingredient sourcing information is becoming a key differentiator',
        recommendation: 'Provide more detailed supply chain information'
      },
      {
        trend: 'Third-party Certifications',
        growth: '+29%',
        description: 'Products with verified certifications show higher trust scores',
        recommendation: 'Pursue additional relevant certifications'
      }
    ],
    scoreOptimization: [
      {
        category: 'Ingredient Disclosure',
        current: 72,
        potential: 89,
        actions: ['Add percentage breakdowns', 'Include sourcing details', 'Specify processing methods']
      },
      {
        category: 'Certifications',
        current: 68,
        potential: 85,
        actions: ['Upload missing certificates', 'Add expiration dates', 'Include certificate IDs']
      },
      {
        category: 'Manufacturing',
        current: 81,
        potential: 92,
        actions: ['Add facility certifications', 'Include quality standards', 'Specify testing protocols']
      }
    ]
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Brain className="w-7 h-7 text-purple-600" />
              <span>AI Insights</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              AI-powered recommendations to improve your product transparency
            </p>
          </div>
          <button
            onClick={handleGenerateInsights}
            disabled={isGenerating}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-lg transition-colors mt-4 sm:mt-0"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating...' : 'Generate New Insights'}</span>
          </button>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Smart Recommendations</h2>
          </div>
          <div className="space-y-4">
            {insights.recommendations.map((rec) => (
              <div key={rec.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={`p-2 rounded-lg ${
                      rec.color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                      rec.color === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                      'bg-blue-100 dark:bg-blue-900/30'
                    }`}>
                      <rec.icon className={`w-5 h-5 ${
                        rec.color === 'green' ? 'text-green-600 dark:text-green-400' :
                        rec.color === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                        'text-blue-600 dark:text-blue-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium text-gray-900 dark:text-white">{rec.title}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          rec.priority === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                        }`}>
                          {rec.priority} priority
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{rec.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Category: {rec.category}</span>
                          <span className={`text-xs font-medium ${
                            rec.impact.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                          }`}>
                            Impact: {rec.impact}
                          </span>
                        </div>
                        <button className="flex items-center space-x-1 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                          <span>{rec.action}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Trends */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Market Trends</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.trends.map((trend, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900 dark:text-white">{trend.trend}</h3>
                  <span className="text-lg font-bold text-green-600 dark:text-green-400">{trend.growth}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{trend.description}</p>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                  <p className="text-sm text-blue-800 dark:text-blue-300">{trend.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Score Optimization */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Target className="w-5 h-5 text-purple-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Score Optimization Opportunities</h2>
          </div>
          <div className="space-y-6">
            {insights.scoreOptimization.map((item, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-900 dark:text-white">{item.category}</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current: {item.current}%</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">Potential: {item.potential}%</span>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                    <span>Current Score</span>
                    <span>Potential Score</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="relative h-2 rounded-full">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${item.current}%` }}
                      />
                      <div 
                        className="absolute top-0 bg-green-400 h-2 rounded-full opacity-50"
                        style={{ width: `${item.potential}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Action Items */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Recommended Actions:</h4>
                  <div className="space-y-1">
                    {item.actions.map((action, actionIndex) => (
                      <div key={actionIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Assistant */}
        <div className="bg-linear-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl border border-purple-200 dark:border-purple-700 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Zap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white">AI Assistant</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get personalized recommendations</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              "Based on your product portfolio analysis, I recommend focusing on ingredient transparency first. 
              This single improvement could increase your average transparency score by 12-15 points across all categories."
            </p>
            <button className="flex items-center space-x-2 text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300">
              <span>Ask AI Assistant</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}