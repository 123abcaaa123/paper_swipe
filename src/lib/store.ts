import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Paper, SwipeAction, UserPreference } from '@/types/paper'

interface PaperStore {
  // 当前卡片栈
  deck: Paper[]
  currentIndex: number
  
  // 用户行为记录
  likedPapers: Set<string>
  mustReadPapers: Set<string>
  discardedPapers: Set<string>
  
  // 操作历史
  actionHistory: SwipeAction[]
  
  // 收藏切换
  toggleLike: (id: string) => void
  
  // 推荐理由反馈
  reasonFeedback: Record<string, { agree?: boolean; reason?: string }>
  setReasonAgree: (id: string, agree: boolean) => void
  setReasonDisagree: (id: string, reason: string) => void
  
  // Actions
  setDeck: (papers: Paper[]) => void
  addToDeck: (papers: Paper[]) => void
  nextCard: () => void
  
  // 滑动操作
  swipeLeft: (paperId: string) => void
  swipeRight: (paperId: string) => void
  swipeUp: (paperId: string) => void
  swipeDown: (paperId: string) => void
  
  // 数据管理
  clearHistory: () => void
  exportData: () => UserPreference
  importData: (data: UserPreference) => void
  
  // 获取当前卡片
  getCurrentCard: () => Paper | null
  getRemainingCount: () => number
}

export const usePaperStore = create<PaperStore>()(
  persist(
    (set, get) => ({
      deck: [],
      currentIndex: 0,
      likedPapers: new Set(),
      mustReadPapers: new Set(),
      discardedPapers: new Set(),
      actionHistory: [],
      reasonFeedback: {},

      toggleLike: (id) => set(state => {
        const liked = new Set(state.likedPapers)
        if (liked.has(id)) {
          liked.delete(id)
        } else {
          liked.add(id)
        }
        return { likedPapers: liked }
      }),

      setReasonAgree: (id, agree) => set(state => ({
        reasonFeedback: { 
          ...state.reasonFeedback, 
          [id]: { ...state.reasonFeedback[id], agree } 
        }
      })),

      setReasonDisagree: (id, reason) => set(state => ({
        reasonFeedback: { 
          ...state.reasonFeedback, 
          [id]: { agree: false, reason } 
        }
      })),

      setDeck: (papers) => set({ 
        deck: papers, 
        currentIndex: 0 
      }),

      addToDeck: (papers) => set((state) => ({
        deck: [...state.deck, ...papers]
      })),

      nextCard: () => set((state) => ({
        currentIndex: Math.min(state.currentIndex + 1, state.deck.length - 1)
      })),

      swipeLeft: (paperId) => set((state) => {
        const newDiscarded = new Set(state.discardedPapers)
        newDiscarded.add(paperId)
        
        return {
          discardedPapers: newDiscarded,
          currentIndex: state.currentIndex + 1,
          actionHistory: [...state.actionHistory, {
            type: 'discard',
            paperId,
            timestamp: Date.now()
          }]
        }
      }),

      swipeRight: (paperId) => set((state) => {
        const newLiked = new Set(state.likedPapers)
        newLiked.add(paperId)
        
        return {
          likedPapers: newLiked,
          currentIndex: state.currentIndex + 1,
          actionHistory: [...state.actionHistory, {
            type: 'like',
            paperId,
            timestamp: Date.now()
          }]
        }
      }),

      swipeUp: (paperId) => set((state) => {
        const newMustRead = new Set(state.mustReadPapers)
        const newLiked = new Set(state.likedPapers)
        newMustRead.add(paperId)
        newLiked.add(paperId) // 必读的也加入喜欢
        
        return {
          mustReadPapers: newMustRead,
          likedPapers: newLiked,
          currentIndex: state.currentIndex + 1,
          actionHistory: [...state.actionHistory, {
            type: 'mustRead',
            paperId,
            timestamp: Date.now()
          }]
        }
      }),

      swipeDown: (paperId) => set((state) => ({
        currentIndex: state.currentIndex + 1,
        actionHistory: [...state.actionHistory, {
          type: 'skip',
          paperId,
          timestamp: Date.now()
        }]
      })),

      clearHistory: () => set({
        likedPapers: new Set(),
        mustReadPapers: new Set(),
        discardedPapers: new Set(),
        actionHistory: []
      }),

      exportData: () => {
        const state = get()
        return {
          likedPapers: Array.from(state.likedPapers),
          mustReadPapers: Array.from(state.mustReadPapers),
          discardedPapers: Array.from(state.discardedPapers),
          conceptWeights: {}, // TODO: 实现概念权重
          lastUpdated: Date.now()
        }
      },

      importData: (data) => set({
        likedPapers: new Set(data.likedPapers),
        mustReadPapers: new Set(data.mustReadPapers),
        discardedPapers: new Set(data.discardedPapers)
      }),

      getCurrentCard: () => {
        const state = get()
        return state.deck[state.currentIndex] || null
      },

      getRemainingCount: () => {
        const state = get()
        return Math.max(0, state.deck.length - state.currentIndex)
      }
    }),
    {
      name: 'paper-swipe-storage',
      // 只持久化用户偏好，不持久化卡片栈
      partialize: (state) => ({
        // 不持久化 likedPapers，每次刷新页面都重置
        mustReadPapers: Array.from(state.mustReadPapers),
        discardedPapers: Array.from(state.discardedPapers),
        actionHistory: state.actionHistory.slice(-100) // 只保留最近100个操作
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // 将数组转换回Set
          state.likedPapers = new Set() // 始终初始化为空
          state.mustReadPapers = new Set(state.mustReadPapers as any)
          state.discardedPapers = new Set(state.discardedPapers as any)
        }
      }
    }
  )
)