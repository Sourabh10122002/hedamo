'use client'

import { useState } from 'react'
import { Plus, Trash2, Award, Calendar, Shield, Upload } from 'lucide-react'
import { Certification } from '@/types'

interface CertificationsStepProps {
  data: {
    certifications: Certification[]
  }
  updateData: (data: any) => void
}

const commonCertifications = [
  'USDA Organic',
  'Fair Trade Certified',
  'Non-GMO Project Verified',
  'Rainforest Alliance',
  'Cradle to Cradle',
  'ENERGY STAR',
  'Forest Stewardship Council (FSC)',
  'Global Organic Textile Standard (GOTS)',
  'Leaping Bunny (Cruelty-Free)',
  'B Corp Certified',
  'ISO 14001',
  'Carbon Neutral',
  'Other'
]

export default function CertificationsStep({ data, updateData }: CertificationsStepProps) {
  const [newCertification, setNewCertification] = useState<Partial<Certification>>({
    name: '',
    issuer: '',
    validUntil: '',
    verified: false,
    certificateId: ''
  })

  const addCertification = () => {
    if (!newCertification.name?.trim() || !newCertification.issuer?.trim()) return

    const certification: Certification = {
      id: Date.now().toString(),
      name: newCertification.name,
      issuer: newCertification.issuer,
      validUntil: newCertification.validUntil || '',
      verified: newCertification.verified || false,
      certificateId: newCertification.certificateId || undefined
    }

    updateData({
      certifications: [...data.certifications, certification]
    })

    // Reset form
    setNewCertification({
      name: '',
      issuer: '',
      validUntil: '',
      verified: false,
      certificateId: ''
    })
  }

  const removeCertification = (id: string) => {
    updateData({
      certifications: data.certifications.filter(cert => cert.id !== id)
    })
  }

  const updateCertification = (id: string, updates: Partial<Certification>) => {
    updateData({
      certifications: data.certifications.map(cert => 
        cert.id === id ? { ...cert, ...updates } : cert
      )
    })
  }

  const isValidDate = (dateString: string) => {
    const date = new Date(dateString)
    return date > new Date()
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Certifications & Standards</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Add certifications to boost your product's transparency score and build customer trust
        </p>
      </div>

      {/* Add New Certification Form */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-4">
        <h3 className="font-medium text-gray-900 dark:text-white">Add New Certification</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Certification Name *
            </label>
            <select
              value={newCertification.name || ''}
              onChange={(e) => setNewCertification(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">Select a certification</option>
              {commonCertifications.map((cert) => (
                <option key={cert} value={cert}>
                  {cert}
                </option>
              ))}
            </select>
            {newCertification.name === 'Other' && (
              <input
                type="text"
                placeholder="Enter custom certification name"
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                onChange={(e) => setNewCertification(prev => ({ ...prev, name: e.target.value }))}
              />
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Issuing Organization *
            </label>
            <input
              type="text"
              value={newCertification.issuer || ''}
              onChange={(e) => setNewCertification(prev => ({ ...prev, issuer: e.target.value }))}
              placeholder="e.g., USDA, Fair Trade USA"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Valid Until
            </label>
            <div className="relative">
              <input
                type="date"
                value={newCertification.validUntil || ''}
                onChange={(e) => setNewCertification(prev => ({ ...prev, validUntil: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <Calendar className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Certificate ID
            </label>
            <input
              type="text"
              value={newCertification.certificateId || ''}
              onChange={(e) => setNewCertification(prev => ({ ...prev, certificateId: e.target.value }))}
              placeholder="e.g., USDA-ORG-123456"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={newCertification.verified || false}
              onChange={(e) => setNewCertification(prev => ({ ...prev, verified: e.target.checked }))}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
            <span className="ml-2 text-sm text-gray-700">Verified Certification</span>
          </label>
        </div>

        <button
          onClick={addCertification}
          disabled={!newCertification.name?.trim() || !newCertification.issuer?.trim()}
          className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Certification
        </button>
      </div>

      {/* Certifications List */}
      {data.certifications.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Added Certifications ({data.certifications.length})</h3>
          
          <div className="space-y-3">
            {data.certifications.map((certification) => (
              <div key={certification.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Certification Name</label>
                        <input
                          type="text"
                          value={certification.name}
                          onChange={(e) => updateCertification(certification.id, { name: e.target.value })}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Issuing Organization</label>
                        <input
                          type="text"
                          value={certification.issuer}
                          onChange={(e) => updateCertification(certification.id, { issuer: e.target.value })}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Valid Until</label>
                        <input
                          type="date"
                          value={certification.validUntil}
                          onChange={(e) => updateCertification(certification.id, { validUntil: e.target.value })}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                        />
                        {certification.validUntil && !isValidDate(certification.validUntil) && (
                          <p className="text-xs text-red-600 mt-1">This certification has expired</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Certificate ID</label>
                        <input
                          type="text"
                          value={certification.certificateId || ''}
                          onChange={(e) => updateCertification(certification.id, { certificateId: e.target.value })}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={certification.verified}
                          onChange={(e) => updateCertification(certification.id, { verified: e.target.checked })}
                          className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                        />
                        <span className="ml-2 text-sm text-gray-700 flex items-center">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </span>
                      </label>

                      <div className="flex items-center text-sm text-gray-500">
                        <Upload className="w-3 h-3 mr-1" />
                        Certificate document (optional)
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeCertification(certification.id)}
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
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <h3 className="font-medium text-purple-900 mb-2">🏆 Tips for certification transparency:</h3>
        <ul className="text-sm text-purple-800 space-y-1">
          <li>• Include all relevant certifications, even if expired (mark expiration dates)</li>
          <li>• Provide certificate IDs when available for verification</li>
          <li>• Mark certifications as verified if you have documentation</li>
          <li>• Industry-specific certifications often carry more weight</li>
        </ul>
      </div>

      {data.certifications.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Award className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No certifications added yet. Certifications are optional but boost transparency scores.</p>
        </div>
      )}
    </div>
  )
}