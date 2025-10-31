'use client'

import { useState } from 'react'
import { Package, FileText } from 'lucide-react'

interface BasicInfoStepProps {
  data: {
    name: string
    category: string
    description: string
  }
  updateData: (data: any) => void
}

const categories = [
  'Food & Beverages',
  'Personal Care',
  'Household Products',
  'Textiles & Clothing',
  'Electronics',
  'Health & Wellness',
  'Beauty & Cosmetics',
  'Pet Products',
  'Other'
]

export default function BasicInfoStep({ data, updateData }: BasicInfoStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: string, value: string) => {
    updateData({ [field]: value })
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateField = (field: string, value: string) => {
    if (!value.trim()) {
      setErrors(prev => ({ ...prev, [field]: 'This field is required' }))
      return false
    }
    return true
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Package className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Basic Product Information</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Start by providing the essential details about your product
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product Name */}
        <div className="md:col-span-2">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Product Name *
          </label>
          <input
            type="text"
            id="name"
            value={data.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            onBlur={(e) => validateField('name', e.target.value)}
            placeholder="Enter your product name"
            className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.name ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
          )}
        </div>

        {/* Category */}
        <div className="md:col-span-2">
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category *
          </label>
          <select
            id="category"
            value={data.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            onBlur={(e) => validateField('category', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.category ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
            }`}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.category}</p>
          )}
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Product Description
          </label>
          <div className="relative">
            <textarea
              id="description"
              value={data.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your product, its benefits, and key features..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
            />
            <FileText className="absolute top-3 right-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
          </div>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            A detailed description helps our AI provide better transparency analysis
          </p>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 dark:text-blue-300 mb-2">💡 Tips for better transparency scoring:</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• Use clear, descriptive product names</li>
          <li>• Select the most accurate category for your product</li>
          <li>• Include key benefits and intended use in the description</li>
          <li>• Mention any unique features or selling points</li>
        </ul>
      </div>
    </div>
  )
}