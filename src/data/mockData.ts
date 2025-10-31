import { Product, DashboardStats } from '@/types'

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Organic Herbal Tea',
    category: 'Beverages',
    score: 72,
    status: 'active',
    lastUpdated: '2024-01-15',
    image: '/api/placeholder/300/200',
    description: 'Premium organic herbal tea blend with chamomile and lavender',
    ingredients: [
      { id: '1', name: 'Chamomile', percentage: 40, source: 'Egypt', organic: true, verified: true },
      { id: '2', name: 'Lavender', percentage: 30, source: 'France', organic: true, verified: true },
      { id: '3', name: 'Lemon Balm', percentage: 20, source: 'Bulgaria', organic: true, verified: false },
      { id: '4', name: 'Natural Flavoring', percentage: 10, source: 'Unknown', organic: false, verified: false }
    ],
    certifications: [
      { id: '1', name: 'USDA Organic', issuer: 'USDA', validUntil: '2025-12-31', verified: true, certificateId: 'ORG-2024-001' },
      { id: '2', name: 'Fair Trade', issuer: 'Fair Trade USA', validUntil: '2025-06-30', verified: true, certificateId: 'FT-2024-TEA-001' }
    ],
    aiAnalysis: {
      score: 72,
      explanation: 'Moderate transparency. Missing sourcing details for 2 ingredients and unclear packaging recyclability.',
      suggestions: [
        'Add sourcing details for natural flavoring ingredient',
        'Include certification ID for lemon balm organic claim',
        'Clarify packaging recyclability and disposal instructions',
        'Provide more detailed supply chain information'
      ],
      flags: ['Incomplete sourcing', 'Unverified organic claim'],
      lastAnalyzed: '2024-01-15T10:30:00Z',
      breakdown: {
        sourcing: 65,
        certifications: 85,
        packaging: 60,
        labeling: 78
      }
    }
  },
  {
    id: '2',
    name: 'Sustainable Coffee Beans',
    category: 'Beverages',
    score: 89,
    status: 'active',
    lastUpdated: '2024-01-14',
    image: '/api/placeholder/300/200',
    description: 'Single-origin coffee beans from sustainable farms',
    ingredients: [
      { id: '1', name: 'Arabica Coffee Beans', percentage: 100, source: 'Colombia', organic: true, verified: true }
    ],
    certifications: [
      { id: '1', name: 'Rainforest Alliance', issuer: 'Rainforest Alliance', validUntil: '2025-12-31', verified: true },
      { id: '2', name: 'USDA Organic', issuer: 'USDA', validUntil: '2025-12-31', verified: true }
    ],
    aiAnalysis: {
      score: 89,
      explanation: 'Excellent transparency with comprehensive sourcing information and verified certifications.',
      suggestions: [
        'Consider adding carbon footprint information',
        'Include farmer payment details for enhanced transparency'
      ],
      flags: [],
      lastAnalyzed: '2024-01-14T14:20:00Z',
      breakdown: {
        sourcing: 95,
        certifications: 90,
        packaging: 85,
        labeling: 86
      }
    }
  },
  {
    id: '3',
    name: 'Natural Skincare Cream',
    category: 'Personal Care',
    score: 45,
    status: 'flagged',
    lastUpdated: '2024-01-13',
    image: '/api/placeholder/300/200',
    description: 'Moisturizing cream with natural ingredients',
    ingredients: [
      { id: '1', name: 'Shea Butter', percentage: 25, source: 'Ghana', organic: false, verified: true },
      { id: '2', name: 'Coconut Oil', percentage: 20, source: 'Philippines', organic: true, verified: true },
      { id: '3', name: 'Vitamin E', percentage: 5, source: 'Unknown', organic: false, verified: false },
      { id: '4', name: 'Fragrance', percentage: 2, source: 'Unknown', organic: false, verified: false },
      { id: '5', name: 'Preservatives', percentage: 3, source: 'Unknown', organic: false, verified: false }
    ],
    certifications: [],
    aiAnalysis: {
      score: 45,
      explanation: 'Low transparency score due to multiple unknown ingredient sources and lack of certifications.',
      suggestions: [
        'Provide detailed sourcing information for all ingredients',
        'Obtain relevant certifications (organic, cruelty-free)',
        'Specify types and sources of preservatives used',
        'Clarify fragrance composition and allergen information',
        'Add sustainability information for packaging'
      ],
      flags: ['Unknown ingredient sources', 'No certifications', 'Potential allergens'],
      lastAnalyzed: '2024-01-13T09:15:00Z',
      breakdown: {
        sourcing: 35,
        certifications: 20,
        packaging: 50,
        labeling: 75
      }
    }
  },
  {
    id: '4',
    name: 'Eco-Friendly Detergent',
    category: 'Household',
    score: 78,
    status: 'active',
    lastUpdated: '2024-01-12',
    image: '/api/placeholder/300/200',
    description: 'Plant-based laundry detergent with biodegradable formula',
    ingredients: [
      { id: '1', name: 'Coconut-based Surfactants', percentage: 30, source: 'Malaysia', organic: false, verified: true },
      { id: '2', name: 'Citric Acid', percentage: 15, source: 'Brazil', organic: false, verified: true },
      { id: '3', name: 'Essential Oils', percentage: 5, source: 'Various', organic: true, verified: true }
    ],
    certifications: [
      { id: '1', name: 'EPA Safer Choice', issuer: 'EPA', validUntil: '2025-12-31', verified: true }
    ],
    aiAnalysis: {
      score: 78,
      explanation: 'Good transparency with verified ingredients and environmental certification.',
      suggestions: [
        'Specify individual essential oil sources',
        'Add biodegradability test results',
        'Include packaging recyclability information'
      ],
      flags: ['Vague essential oil sourcing'],
      lastAnalyzed: '2024-01-12T16:45:00Z',
      breakdown: {
        sourcing: 75,
        certifications: 80,
        packaging: 70,
        labeling: 85
      }
    }
  },
  {
    id: '5',
    name: 'Organic Baby Food',
    category: 'Food',
    score: 92,
    status: 'active',
    lastUpdated: '2024-01-11',
    image: '/api/placeholder/300/200',
    description: 'Pureed organic vegetables for infants',
    ingredients: [
      { id: '1', name: 'Organic Sweet Potato', percentage: 60, source: 'North Carolina, USA', organic: true, verified: true },
      { id: '2', name: 'Organic Carrots', percentage: 30, source: 'California, USA', organic: true, verified: true },
      { id: '3', name: 'Organic Apple', percentage: 10, source: 'Washington, USA', organic: true, verified: true }
    ],
    certifications: [
      { id: '1', name: 'USDA Organic', issuer: 'USDA', validUntil: '2025-12-31', verified: true },
      { id: '2', name: 'Non-GMO Project', issuer: 'Non-GMO Project', validUntil: '2025-12-31', verified: true }
    ],
    aiAnalysis: {
      score: 92,
      explanation: 'Excellent transparency with complete organic sourcing and comprehensive certifications.',
      suggestions: [
        'Consider adding farm-specific information',
        'Include nutritional analysis details'
      ],
      flags: [],
      lastAnalyzed: '2024-01-11T11:30:00Z',
      breakdown: {
        sourcing: 95,
        certifications: 95,
        packaging: 85,
        labeling: 92
      }
    }
  },
  {
    id: '6',
    name: 'Artisan Chocolate Bar',
    category: 'Food',
    score: 67,
    status: 'pending',
    lastUpdated: '2024-01-10',
    image: '/api/placeholder/300/200',
    description: 'Dark chocolate with 70% cacao content',
    ingredients: [
      { id: '1', name: 'Cacao Beans', percentage: 70, source: 'Ecuador', organic: true, verified: true },
      { id: '2', name: 'Cane Sugar', percentage: 25, source: 'Brazil', organic: true, verified: false },
      { id: '3', name: 'Cocoa Butter', percentage: 5, source: 'Unknown', organic: false, verified: false }
    ],
    certifications: [
      { id: '1', name: 'Fair Trade', issuer: 'Fair Trade USA', validUntil: '2025-06-30', verified: true }
    ],
    aiAnalysis: {
      score: 67,
      explanation: 'Moderate transparency. Good cacao sourcing but missing information for other ingredients.',
      suggestions: [
        'Verify organic status of cane sugar',
        'Provide sourcing details for cocoa butter',
        'Add information about processing methods',
        'Include farmer payment information'
      ],
      flags: ['Unverified organic claims', 'Unknown cocoa butter source'],
      lastAnalyzed: '2024-01-10T13:20:00Z',
      breakdown: {
        sourcing: 60,
        certifications: 75,
        packaging: 65,
        labeling: 68
      }
    }
  }
]

export const dashboardStats: DashboardStats = {
  totalProducts: mockProducts.length,
  averageScore: Math.round(mockProducts.reduce((sum, product) => sum + product.score, 0) / mockProducts.length),
  flaggedProducts: mockProducts.filter(product => product.status === 'flagged').length,
  pendingReviews: mockProducts.filter(product => product.status === 'pending').length
}

// Mock API functions
export const fetchProducts = async (): Promise<Product[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockProducts
}

export const fetchProduct = async (id: string): Promise<Product | null> => {
  await new Promise(resolve => setTimeout(resolve, 300))
  return mockProducts.find(product => product.id === id) || null
}

export const fetchDashboardStats = async (): Promise<DashboardStats> => {
  await new Promise(resolve => setTimeout(resolve, 200))
  return dashboardStats
}