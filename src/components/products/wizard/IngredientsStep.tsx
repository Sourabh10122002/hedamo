'use client'

import { useState } from 'react'
import { Plus, Trash2, Leaf, MapPin, CheckCircle } from 'lucide-react'
import { Ingredient } from '@/types'

interface IngredientsStepProps {
  data: {
    ingredients: Ingredient[]
  }
  updateData: (data: any) => void
}

export default function IngredientsStep({ data, updateData }: IngredientsStepProps) {
  const [newIngredient, setNewIngredient] = useState<Partial<Ingredient>>({
    name: '',
    percentage: undefined,
    source: '',
    organic: false,
    verified: false
  })

  const addIngredient = () => {
    if (!newIngredient.name?.trim()) return

    const ingredient: Ingredient = {
      id: Date.now().toString(),
      name: newIngredient.name,
      percentage: newIngredient.percentage,
      source: newIngredient.source || undefined,
      organic: newIngredient.organic || false,
      verified: newIngredient.verified || false
    }

    updateData({
      ingredients: [...data.ingredients, ingredient]
    })

    // Reset form
    setNewIngredient({
      name: '',
      percentage: undefined,
      source: '',
      organic: false,
      verified: false
    })
  }

  const removeIngredient = (id: string) => {
    updateData({
      ingredients: data.ingredients.filter(ing => ing.id !== id)
    })
  }

  const updateIngredient = (id: string, updates: Partial<Ingredient>) => {
    updateData({
      ingredients: data.ingredients.map(ing => 
        ing.id === id ? { ...ing, ...updates } : ing
      )
    })
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Leaf className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Product Ingredients</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Add ingredients to improve transparency and help customers make informed decisions
        </p>
      </div>

      {/* Add New Ingredient Form */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-4">
        <h3 className="font-medium text-gray-900 dark:text-white">Add New Ingredient</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Ingredient Name *
            </label>
            <input
              type="text"
              value={newIngredient.name || ''}
              onChange={(e) => setNewIngredient(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Organic Coconut Oil"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Percentage (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={newIngredient.percentage || ''}
              onChange={(e) => setNewIngredient(prev => ({ 
                ...prev, 
                percentage: e.target.value ? parseFloat(e.target.value) : undefined 
              }))}
              placeholder="25.5"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Source/Origin
            </label>
            <input
              type="text"
              value={newIngredient.source || ''}
              onChange={(e) => setNewIngredient(prev => ({ ...prev, source: e.target.value }))}
              placeholder="e.g., Philippines"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={newIngredient.organic || false}
              onChange={(e) => setNewIngredient(prev => ({ ...prev, organic: e.target.checked }))}
              className="rounded border-gray-300 dark:border-gray-600 text-green-600 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Organic</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={newIngredient.verified || false}
              onChange={(e) => setNewIngredient(prev => ({ ...prev, verified: e.target.checked }))}
              className="rounded border-gray-300 dark:border-gray-600 text-green-600 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Verified Source</span>
          </label>
        </div>

        <button
          onClick={addIngredient}
          disabled={!newIngredient.name?.trim()}
          className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Ingredient
        </button>
      </div>

      {/* Ingredients List */}
      {data.ingredients.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900 dark:text-white">Added Ingredients ({data.ingredients.length})</h3>
          
          <div className="space-y-3">
            {data.ingredients.map((ingredient) => (
              <div key={ingredient.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Name</label>
                      <input
                        type="text"
                        value={ingredient.name}
                        onChange={(e) => updateIngredient(ingredient.id, { name: e.target.value })}
                        className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded focus:ring-1 focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Percentage</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        value={ingredient.percentage || ''}
                        onChange={(e) => updateIngredient(ingredient.id, { 
                          percentage: e.target.value ? parseFloat(e.target.value) : undefined 
                        })}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Source</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={ingredient.source || ''}
                          onChange={(e) => updateIngredient(ingredient.id, { source: e.target.value })}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-green-500 focus:border-green-500"
                        />
                        {ingredient.source && (
                          <MapPin className="absolute right-2 top-1.5 w-3 h-3 text-gray-400" />
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={ingredient.organic || false}
                          onChange={(e) => updateIngredient(ingredient.id, { organic: e.target.checked })}
                          className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <span className="ml-1 text-xs text-gray-700">Organic</span>
                      </label>

                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={ingredient.verified || false}
                          onChange={(e) => updateIngredient(ingredient.id, { verified: e.target.checked })}
                          className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <CheckCircle className="ml-1 w-3 h-3 text-gray-700" />
                      </label>
                    </div>
                  </div>

                  <button
                    onClick={() => removeIngredient(ingredient.id)}
                    className="ml-4 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-medium text-green-900 mb-2">🌱 Tips for better ingredient transparency:</h3>
        <ul className="text-sm text-green-800 space-y-1">
          <li>• Include all ingredients, even in small quantities</li>
          <li>• Provide source information when available</li>
          <li>• Mark organic and verified ingredients for higher scores</li>
          <li>• Use specific names (e.g., "Organic Virgin Coconut Oil" vs "Oil")</li>
        </ul>
      </div>

      {data.ingredients.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Leaf className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No ingredients added yet. Add your first ingredient above.</p>
        </div>
      )}
    </div>
  )
}