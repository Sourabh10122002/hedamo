'use client'

import { motion } from 'framer-motion'
import { 
  CheckCircle, 
  Package, 
  Leaf, 
  Award, 
  AlertTriangle,
  Loader2,
  Sparkles,
  TrendingUp
} from 'lucide-react'

interface ReviewStepProps {
  data: {
    name: string
    category: string
    description: string
    ingredients: any[]
    certifications: any[]
  }
  onSubmit: () => void
  isSubmitting: boolean
}

export default function ReviewStep({ data, onSubmit, isSubmitting }: ReviewStepProps) {
  const getEstimatedScore = () => {
    let score = 40 // Base score
    
    // Basic info completeness
    if (data.name.trim()) score += 10
    if (data.category.trim()) score += 5
    if (data.description.trim()) score += 10
    
    // Ingredients scoring
    score += Math.min(data.ingredients.length * 5, 20) // Up to 20 points for ingredients
    const organicIngredients = data.ingredients.filter(ing => ing.organic).length
    const verifiedIngredients = data.ingredients.filter(ing => ing.verified).length
    score += organicIngredients * 2 // 2 points per organic ingredient
    score += verifiedIngredients * 2 // 2 points per verified ingredient
    
    // Certifications scoring
    score += Math.min(data.certifications.length * 8, 24) // Up to 24 points for certifications
    const verifiedCerts = data.certifications.filter(cert => cert.verified).length
    score += verifiedCerts * 3 // 3 points per verified certification
    
    return Math.min(score, 100)
  }

  const estimatedScore = getEstimatedScore()

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent'
    if (score >= 80) return 'Very Good'
    if (score >= 70) return 'Good'
    if (score >= 60) return 'Fair'
    return 'Needs Improvement'
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Review & Submit</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Review your product information before submitting for AI analysis
        </p>
      </div>

      {/* Estimated Score Preview */}
      <div className="bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
            Estimated Transparency Score
          </h3>
          <div className="text-right">
            <div className={`text-3xl font-bold ${getScoreColor(estimatedScore)}`}>
              {estimatedScore}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{getScoreLabel(estimatedScore)}</div>
          </div>
        </div>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          This is a preliminary estimate. Our AI will provide a detailed analysis after submission.
        </p>
      </div>

      {/* Product Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
            <Package className="w-4 h-4 mr-2 text-blue-600 dark:text-blue-400" />
            Basic Information
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Name:</span>
              <span className="font-medium text-gray-900 dark:text-white">{data.name || 'Not provided'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Category:</span>
              <span className="font-medium text-gray-900 dark:text-white">{data.category || 'Not provided'}</span>
            </div>
            <div className="mt-3">
              <span className="text-gray-600 dark:text-gray-400 block mb-1">Description:</span>
              <p className="text-gray-900 dark:text-white text-xs leading-relaxed">
                {data.description || 'No description provided'}
              </p>
            </div>
          </div>
        </div>

        {/* Ingredients Summary */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
            <Leaf className="w-4 h-4 mr-2 text-green-600 dark:text-green-400" />
            Ingredients ({data.ingredients.length})
          </h3>
          {data.ingredients.length > 0 ? (
            <div className="space-y-2">
              {data.ingredients.slice(0, 3).map((ingredient, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 dark:text-white">{ingredient.name}</span>
                  <div className="flex items-center gap-1">
                    {ingredient.organic && (
                      <span className="px-1.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs rounded">
                        Organic
                      </span>
                    )}
                    {ingredient.verified && (
                      <span className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded">
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {data.ingredients.length > 3 && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  +{data.ingredients.length - 3} more ingredients
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">No ingredients added</p>
          )}
        </div>

        {/* Certifications Summary */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 lg:col-span-2">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
            <Award className="w-4 h-4 mr-2 text-purple-600 dark:text-purple-400" />
            Certifications ({data.certifications.length})
          </h3>
          {data.certifications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.certifications.map((cert, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded text-sm">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{cert.name}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">{cert.issuer}</div>
                  </div>
                  {cert.verified && (
                    <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded">
                      Verified
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">No certifications added</p>
          )}
        </div>
      </div>

      {/* Improvement Suggestions */}
      {estimatedScore < 80 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <h3 className="font-medium text-yellow-900 dark:text-yellow-300 mb-2 flex items-center">
            <TrendingUp className="w-4 h-4 mr-2" />
            Quick Tips to Improve Your Score
          </h3>
          <ul className="text-sm text-yellow-800 dark:text-yellow-300 space-y-1">
            {data.ingredients.length < 3 && (
              <li>• Add more ingredient details for better transparency</li>
            )}
            {data.ingredients.filter(ing => ing.organic).length === 0 && (
              <li>• Mark organic ingredients to boost your score</li>
            )}
            {data.certifications.length === 0 && (
              <li>• Add relevant certifications if available</li>
            )}
            {!data.description.trim() && (
              <li>• Add a detailed product description</li>
            )}
          </ul>
        </div>
      )}

      {/* Submit Button */}
      <div className="flex justify-center pt-6">
        <motion.button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex items-center px-8 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Analyzing with AI...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Submit for AI Analysis
            </>
          )}
        </motion.button>
      </div>

      {/* AI Analysis Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 dark:text-blue-300 mb-2">🤖 What happens next?</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• Our AI will analyze your product for transparency gaps</li>
          <li>• You'll receive detailed suggestions for improvement</li>
          <li>• Risk flags will be identified and explained</li>
          <li>• A comprehensive transparency score will be generated</li>
        </ul>
      </div>
    </div>
  )
}