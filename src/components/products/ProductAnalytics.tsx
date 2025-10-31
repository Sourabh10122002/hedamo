'use client'

import { motion } from 'framer-motion'
import { 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  TrendingUp, 
  Award,
  Lightbulb,
  Flag,
  X
} from 'lucide-react'
import { Product, AIAnalysis } from '@/types'
import RadialProgressChart from '@/components/charts/RadialProgressChart'
import { getScoreColor, formatScore } from '@/lib/utils'

interface ProductAnalyticsProps {
  product: Product
  onClose: () => void
}

export default function ProductAnalytics({ product, onClose }: ProductAnalyticsProps) {
  const analysis = product.aiAnalysis

  const getSeverityColor = (flag: string) => {
    const lowSeverity = ['minor', 'low', 'suggestion']
    const highSeverity = ['critical', 'high', 'urgent', 'incomplete', 'unverified']
    
    if (lowSeverity.some(keyword => flag.toLowerCase().includes(keyword))) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }
    if (highSeverity.some(keyword => flag.toLowerCase().includes(keyword))) {
      return 'bg-red-100 text-red-800 border-red-200'
    }
    return 'bg-blue-100 text-blue-800 border-blue-200'
  }

  const getScoreCategory = (score: number) => {
    if (score >= 90) return { label: 'Excellent', color: 'text-green-600', icon: Award }
    if (score >= 80) return { label: 'Very Good', color: 'text-green-500', icon: CheckCircle }
    if (score >= 70) return { label: 'Good', color: 'text-blue-500', icon: TrendingUp }
    if (score >= 60) return { label: 'Fair', color: 'text-yellow-500', icon: Info }
    return { label: 'Needs Improvement', color: 'text-red-500', icon: AlertTriangle }
  }

  const scoreCategory = getScoreCategory(product.score)
  const ScoreIcon = scoreCategory.icon

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{product.name}</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Product Analytics & AI Insights</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Score Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Radial Chart */}
            <div className="flex flex-col items-center">
              <RadialProgressChart 
                score={product.score} 
                size={200}
                strokeWidth={12}
              />
              <div className="mt-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <ScoreIcon className={`w-5 h-5 ${scoreCategory.color}`} />
                  <span className={`font-semibold ${scoreCategory.color}`}>
                    {scoreCategory.label}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Transparency Score: {formatScore(product.score)}/100
                </p>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Product Details</h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Category</span>
                  <span className="font-medium text-gray-900 dark:text-white">{product.category}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Status</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : product.status === 'draft'
                      ? 'bg-yellow-100 text-yellow-800'
                      : product.status === 'flagged'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Last Updated</span>
                  <span className="font-medium text-gray-900 dark:text-white">{product.lastUpdated}</span>
                </div>
                {product.description && (
                  <div className="py-2">
                    <span className="text-gray-600 dark:text-gray-400 block mb-2">Description</span>
                    <p className="text-gray-900 dark:text-white text-sm leading-relaxed">{product.description}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* AI Analysis Section */}
          {analysis && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-500" />
                AI Analysis & Insights
              </h3>

              {/* Explanation */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Analysis Summary</h4>
                <p className="text-blue-800 leading-relaxed">{analysis.explanation}</p>
              </div>

              {/* Suggestions */}
              {analysis.suggestions.length > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-medium text-green-900 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    Improvement Suggestions
                  </h4>
                  <div className="space-y-3">
                    {analysis.suggestions.map((suggestion, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100"
                      >
                        <div className="shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                          <span className="text-green-600 text-xs font-medium">{index + 1}</span>
                        </div>
                        <p className="text-green-800 text-sm leading-relaxed">{suggestion}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Risk Flags */}
              {analysis.flags.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-medium text-red-900 mb-3 flex items-center gap-2">
                    <Flag className="w-4 h-4" />
                    Risk Flags & Concerns
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.flags.map((flag, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${getSeverityColor(flag)}`}
                      >
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        {flag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
            <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Edit Product
            </button>
            <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
              Re-analyze with AI
            </button>
            <button className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              Export Report
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}