'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { usePaperStore } from '@/lib/store'
import { mockPapers } from '@/lib/mockData'
import PaperCard from '@/components/PaperCard'
import PaperDetailView from '@/components/PaperDetailView'
import { Paper } from '@/types/paper'
import TikTokActionButtons from '@/components/TikTokActionButtons'

export default function HomePage() {
  const {
    deck,
    currentIndex,
    setDeck,
    swipeLeft,
    swipeRight,
    toggleLike,
    getCurrentCard,
    getRemainingCount,
    likedPapers
  } = usePaperStore()

  const [currentCard, setCurrentCard] = useState(getCurrentCard())
  const [nextCard, setNextCard] = useState(deck[currentIndex + 1] || null)
  const [thirdCard, setThirdCard] = useState(deck[currentIndex + 2] || null)
  const [detailPaper, setDetailPaper] = useState<Paper | null>(null)
  const [actionTriggered, setActionTriggered] = useState<'discard'|'bookmark'|null>(null)

  // Initialize deck on mount
  useEffect(() => {
    if (deck.length === 0) {
      setDeck(mockPapers)
    }
  }, [deck.length, setDeck])

  // Update cards when state changes
  useEffect(() => {
    setCurrentCard(getCurrentCard())
    setNextCard(deck[currentIndex + 1] || null)
    setThirdCard(deck[currentIndex + 2] || null)
  }, [currentIndex, deck, getCurrentCard])

  // 处理滑动
  const handleSwipe = (direction: 'left' | 'right') => {
    if (!currentCard) return
    
    if (direction === 'left') {
      swipeLeft(currentCard.id)
    } else {
      swipeRight(currentCard.id)
    }
  }

  const handleDiscard = () => {
    if (!currentCard) return
    
    // 如果已经收藏，先取消收藏
    if (likedPapers?.has(currentCard.id)) {
      toggleLike(currentCard.id)
    }
    
    setActionTriggered('discard')
    setTimeout(() => {
      swipeLeft(currentCard.id)
      setActionTriggered(null)
    }, 300)
  }

  const handleBookmark = () => {
    if (!currentCard) return
    const wasBookmarked = likedPapers?.has(currentCard.id) || false
    setActionTriggered('bookmark')
    toggleLike(currentCard.id)
    setTimeout(() => {
      if (!wasBookmarked) {
        // 只有从未收藏变为收藏时，才切换到下一张
        swipeRight(currentCard.id)
      }
      // 取消收藏时，停留在当前卡片
      setActionTriggered(null)
    }, 300)
  }

  const handleShare = async () => {
    if (!currentCard) return
    const url = currentCard.oaLink || currentCard.pdfUrl || currentCard.doi || window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ 
          title: currentCard.title, 
          text: `推荐一篇论文：${currentCard.title}`,
          url 
        })
      } else {
        await navigator.clipboard.writeText(`推荐一篇论文：${currentCard.title} ${url}`)
        // 可以在这里添加一个轻量 toast：已复制链接
      }
    } catch (error) {
      // 静默处理分享失败
      console.log('Share failed:', error)
    }
  }

  const handleShowDetail = (paper: Paper) => {
    setDetailPaper(paper)
  }

  const handleCloseDetail = () => {
    setDetailPaper(null)
  }

  const remainingCount = getRemainingCount()
  const hasCards = remainingCount > 0

  return (
    <div className="min-h-dvh h-dvh bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-black flex flex-col overflow-hidden overscroll-contain">
      {/* 顶部导航栏 */}
      <div className="flex-shrink-0 px-4 py-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          {/* 左侧标题 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">论</span>
            </div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">论文探探</h1>
          </div>
          
          {/* 右侧功能按钮 */}
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              收藏夹
            </button>
            <button className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-500 transition-colors">
              登录
            </button>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-2 sm:px-3 py-1 touch-pan-y">
        {hasCards ? (
          <>
            {/* Card Stack - 最大化屏占比 */}
            <div className="relative w-full max-w-lg h-[calc(100dvh-80px)] sm:h-[calc(100dvh-90px)] min-h-[600px] max-h-[1000px]">
              {/* 背景卡片 - 静态显示 */}
              {thirdCard && (
                <div className="absolute w-full h-full pointer-events-none" style={{ 
                  transform: 'scale(0.94) translateY(12px)',
                  opacity: 0.4,
                  filter: 'brightness(0.92)'
                }}>
                  <PaperCard paper={thirdCard} isTop={false} />
                </div>
              )}
              {nextCard && (
                <div className="absolute w-full h-full pointer-events-none" style={{ 
                  transform: 'scale(0.97) translateY(6px)',
                  opacity: 0.7,
                  filter: 'brightness(0.96)'
                }}>
                  <PaperCard paper={nextCard} isTop={false} />
                </div>
              )}
              
              {/* 当前卡片 - 直接显示，无动画 */}
              {currentCard && (
                <div className="absolute w-full h-full">
                  <PaperCard
                    paper={currentCard}
                    onDetailRead={() => handleShowDetail(currentCard)}
                    isTop={true}
                    onSwipeNext={() => handleSwipe('right')}
                  />
                </div>
              )}
            </div>

            {/* 使用共享的抖音风格按钮组件 */}
            <TikTokActionButtons
              onDiscard={handleDiscard}
              onBookmark={handleBookmark}
              onShare={handleShare}
              isBookmarked={currentCard ? likedPapers?.has(currentCard.id) : false}
              disabled={!currentCard}
              showLike={false} // 探探页不显示点赞按钮
              actionTriggered={actionTriggered}
            />
          </>
        ) : (
          /* Empty State */
          <div className="text-center max-w-md px-4">
            <div className="text-5xl sm:text-6xl mb-4">🎉</div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              恭喜！你看完了所有论文
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6">
              刷新页面获取更多论文
            </p>
            
            <button
              onClick={() => {
                setDeck(mockPapers)
              }}
              className="mt-4 sm:mt-6 px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm sm:text-base"
            >
              重新开始
            </button>
          </div>
        )}
      </div>

      {/* Detail View */}
      <AnimatePresence>
        {detailPaper && (
          <PaperDetailView
            paper={detailPaper}
            onClose={handleCloseDetail}
            onDiscard={() => {
              if (detailPaper) {
                handleCloseDetail()
                // 延迟执行swipe，等详情页关闭动画完成后再切换卡片
                setTimeout(() => {
                  swipeLeft(detailPaper.id)
                }, 300)
              }
            }}
            onBookmarkAndNext={() => {
              if (detailPaper) {
                handleCloseDetail()
                // 延迟执行swipe，等详情页关闭动画完成后再切换卡片
                setTimeout(() => {
                  swipeRight(detailPaper.id)
                }, 300)
              }
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}