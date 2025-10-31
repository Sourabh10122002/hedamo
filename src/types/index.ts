export interface Product {
  id: string
  name: string
  category: string
  score: number
  status: 'active' | 'pending' | 'flagged' | 'draft'
  lastUpdated: string
  image?: string
  description?: string
  ingredients?: Ingredient[]
  certifications?: Certification[]
  aiAnalysis?: AIAnalysis
}

export interface Ingredient {
  id: string
  name: string
  percentage?: number
  source?: string
  organic?: boolean
  verified?: boolean
}

export interface Certification {
  id: string
  name: string
  issuer: string
  validUntil: string
  verified: boolean
  certificateId?: string
}

export interface AIAnalysis {
  score: number
  explanation: string
  suggestions: string[]
  flags: string[]
  lastAnalyzed: string
  breakdown: {
    sourcing: number
    certifications: number
    packaging: number
    labeling: number
  }
}

export interface DashboardStats {
  totalProducts: number
  averageScore: number
  flaggedProducts: number
  pendingReviews: number
}

export type SortField = 'name' | 'score' | 'status' | 'lastUpdated'
export type SortDirection = 'asc' | 'desc'

export interface FilterOptions {
  status?: string[]
  scoreRange?: [number, number]
  category?: string[]
}