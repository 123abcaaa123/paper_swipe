'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { XMarkIcon, ShareIcon, StarIcon as StarOutline, HeartIcon as HeartOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarSolid, HeartIcon as HeartSolid } from '@heroicons/react/24/solid'
import { useHeartEmitter, HeartsOverlay } from '@/lib/useHeartEmitter'

interface TikTokActionButtonsProps {
  onLike?: () => void
  onBookmark?: () => void
  onShare?: () => void
  onDiscard?: () => void
  isLiked?: boolean
  isBookmarked?: boolean
  disabled?: boolean
  showLike?: boolean
  dragX?: number
  isDragging?: boolean
  actionTriggered?: string | null
}

export default function TikTokActionButtons({
  onLike,
  onBookmark,
  onShare,
  onDiscard,
  isLiked = false,
  isBookmarked = false,
  disabled = false,
  showLike = true,
  dragX = 0,
  isDragging = false,
  actionTriggered = null
}: TikTokActionButtonsProps) {
  const likeBtnRef = useRef<HTMLButtonElement>(null)
  const bookmarkBtnRef = useRef<HTMLButtonElement>(null)
  const { hearts, emitFromElement, mounted } = useHeartEmitter()

  return (
    <>
      <div 
        className="fixed right-3 flex flex-col gap-3 pointer-events-auto"
        style={{
          bottom: '120px',
          zIndex: 99999,
          transform: 'translateZ(0)', // Force GPU layer
          backfaceVisibility: 'hidden'
        }}
      >
        {/* 点赞 - 爱心（详情页显示） */}
        {showLike && onLike && (
          <motion.button
            ref={likeBtnRef}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              onLike()
              if (!isLiked) {
                emitFromElement(likeBtnRef.current)
              }
          }}
          onDoubleClick={(e) => e.stopPropagation()}
          disabled={disabled}
          className="flex flex-col items-center"
          aria-label={isLiked ? "取消点赞" : "点赞"}
        >
          <motion.div 
            className="p-3 rounded-full shadow-lg bg-white dark:bg-gray-800"
            animate={{
              scale: isLiked ? [1, 1.2, 1] : 1
            }}
            transition={{ 
              scale: { duration: 0.3, ease: "easeOut" }
            }}
            style={{
              backgroundColor: isLiked ? 'rgb(254, 226, 226)' : undefined,
              willChange: 'auto'
            }}
          >
            {isLiked ? (
              <HeartSolid className="w-7 h-7 text-red-500" />
            ) : (
              <HeartOutline className="w-7 h-7 text-gray-700 dark:text-gray-300" />
            )}
          </motion.div>
          <span className={`text-xs mt-1 transition-colors duration-150 ${isLiked ? 'text-red-500' : 'text-gray-600 dark:text-gray-400'}`}>
            {isLiked ? '已赞' : '点赞'}
          </span>
        </motion.button>
      )}

      {/* 收藏 - 星星 */}
      {onBookmark && (
        <motion.button
          ref={bookmarkBtnRef}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation()
            onBookmark()
            if (!isBookmarked) {
              emitFromElement(bookmarkBtnRef.current, '⭐')
            }
          }}
          onDoubleClick={(e) => e.stopPropagation()}
          disabled={disabled}
          className="flex flex-col items-center"
          aria-label={isBookmarked ? "取消收藏" : "收藏"}
        >
          <motion.div 
            className="p-3 rounded-full shadow-lg bg-white dark:bg-gray-800"
            animate={{
              scale: actionTriggered === 'bookmark' ? [1, 1.2, 1] : 1
            }}
            transition={{ 
              scale: { duration: 0.3, ease: "easeOut" }
            }}
            style={{
              backgroundColor: isBookmarked ? 'rgb(254, 240, 138)' : undefined,
              willChange: 'auto'
            }}
          >
            {isBookmarked ? (
              <StarSolid className="w-7 h-7 text-yellow-500" />
            ) : (
              <StarOutline className="w-7 h-7 text-gray-700 dark:text-gray-300" />
            )}
          </motion.div>
          <span className={`text-xs mt-1 transition-colors duration-150 ${isBookmarked ? 'text-amber-500' : 'text-gray-600 dark:text-gray-400'}`}>
            {isBookmarked ? '已藏' : '收藏'}
          </span>
        </motion.button>
      )}

      {/* 转发 */}
      {onShare && (
        <motion.button
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.1 }}
          onClick={(e) => {
            e.stopPropagation()
            onShare()
          }}
          onDoubleClick={(e) => e.stopPropagation()}
          disabled={disabled}
          className="flex flex-col items-center"
          aria-label="转发"
        >
          <div className="p-3 rounded-full shadow-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <ShareIcon className="w-7 h-7 text-gray-700 dark:text-gray-300" />
          </div>
          <span className="text-xs mt-1 text-gray-600 dark:text-gray-400">转发</span>
        </motion.button>
      )}

      {/* 忽略 */}
      {onDiscard && (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation()
            onDiscard()
          }}
          onDoubleClick={(e) => e.stopPropagation()}
          disabled={disabled}
          className="flex flex-col items-center"
          aria-label="忽略"
        >
          <motion.div 
            className="p-3 rounded-full shadow-lg bg-white dark:bg-gray-800"
            animate={{
              scale: actionTriggered === 'discard' ? [1, 1.15, 1] : 1
            }}
            transition={{ 
              scale: { duration: 0.25, ease: "easeOut" }
            }}
            style={{
              backgroundColor: actionTriggered === 'discard' ? 'rgb(239, 239, 239)' : undefined,
              willChange: 'auto'
            }}
          >
            <XMarkIcon 
              className="w-7 h-7 text-gray-700 dark:text-gray-300 transition-colors duration-200"
              style={{
                color: actionTriggered === 'discard' ? '#9ca3af' : undefined
              }}
            />
          </motion.div>
          <span className="text-xs mt-1 text-gray-600 dark:text-gray-400">忽略</span>
        </motion.button>
      )}
    </div>
    
    {/* 渲染爱心动画 */}
    {mounted && <HeartsOverlay hearts={hearts} />}
    </>
  )
}