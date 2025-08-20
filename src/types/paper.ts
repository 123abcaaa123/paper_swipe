export interface Paper {
  id: string
  title: string
  abstract: string
  authors: Author[]
  year: number
  /** 例如 '2014-06'，用于显示 YYYY-MM */
  publishedAt?: string
  citations: number
  venue?: string
  doi?: string
  oaLink?: string
  pdfUrl?: string
  isOA?: boolean
  concepts?: Concept[]
  citedBy?: number
}

export interface Author {
  id?: string
  name: string
  affiliation?: string
}

export interface Concept {
  id: string
  name: string
  score: number
}

export interface SwipeAction {
  type: 'discard' | 'like' | 'mustRead' | 'skip'
  paperId: string
  timestamp: number
}

export interface UserPreference {
  likedPapers: string[]
  mustReadPapers: string[]
  discardedPapers: string[]
  conceptWeights: Record<string, number>
  lastUpdated: number
}