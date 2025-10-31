'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/layout/DashboardLayout'
import BasicInfoStep from '@/components/products/wizard/BasicInfoStep'
import IngredientsStep from '@/components/products/wizard/IngredientsStep'
import CertificationsStep from '@/components/products/wizard/CertificationsStep'
import ReviewStep from '@/components/products/wizard/ReviewStep'
import { Product, Ingredient, Certification } from '@/types'

interface ProductFormData {
  name: string
  category: string
  description: string
  ingredients: Ingredient[]
  certifications: Certification[]
}

const steps = [
  { id: 1, name: 'Basic Info', description: 'Product details and description' },
  { id: 2, name: 'Ingredients', description: 'Add and verify ingredients' },
  { id: 3, name: 'Certifications', description: 'Upload certifications' },
  { id: 4, name: 'Review', description: 'Review and submit' }
]

export default function AddProductPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    category: '',
    description: '',
    ingredients: [],
    certifications: []
  })

  const updateFormData = (data: Partial<ProductFormData>) => {
    setFormData(prev => ({ ...prev, ...data }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Simulate AI analysis
    const mockAIResponse = {
      score: Math.floor(Math.random() * 40) + 60, // 60-100 range
      explanation: "Initial analysis complete. Product shows good transparency potential with room for improvement in sourcing documentation.",
      suggestions: [
        "Add detailed sourcing information for key ingredients",
        "Include batch tracking numbers for better traceability",
        "Consider adding sustainability metrics"
      ],
      flags: formData.ingredients.length < 3 ? ["Limited ingredient information"] : []
    }
    
    setIsSubmitting(false)
    
    // Show success and redirect
    alert(`Product "${formData.name}" submitted successfully! AI Transparency Score: ${mockAIResponse.score}/100`)
    router.push('/products')
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name.trim() !== '' && formData.category.trim() !== ''
      case 2:
        return formData.ingredients.length > 0
      case 3:
        return true // Certifications are optional
      case 4:
        return true
      default:
        return false
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep 
            data={formData} 
            updateData={updateFormData}
          />
        )
      case 2:
        return (
          <IngredientsStep 
            data={formData} 
            updateData={updateFormData}
          />
        )
      case 3:
        return (
          <CertificationsStep 
            data={formData} 
            updateData={updateFormData}
          />
        )
      case 4:
        return (
          <ReviewStep 
            data={formData}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        )
      default:
        return null
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Product</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Follow the steps below to add your product and get AI-powered transparency insights
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                  currentStep > step.id
                    ? 'bg-green-500 border-green-500 text-white'
                    : currentStep === step.id
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : 'bg-white border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <div className="mt-2 text-center">
                  <div className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {step.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 max-w-24">
                    {step.description}
                  </div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 p-6 min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        {currentStep < 4 && (
          <div className="flex justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                currentStep === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </button>
            
            <button
              onClick={nextStep}
              disabled={!isStepValid(currentStep)}
              className={`flex items-center px-6 py-2 rounded-lg transition-colors ${
                isStepValid(currentStep)
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}