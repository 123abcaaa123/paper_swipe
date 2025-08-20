'use client'

import { motion } from 'framer-motion'
import { XMarkIcon, ArrowRightIcon, ShareIcon, StarIcon as StarOutline } from '@heroicons/react/24/outline'

interface CardActionDockProps {
  onRead: () => void
  onDiscard: () => void
  onBookmark: () => void
  onShare: () => void
  disabled?: boolean
}

export default function CardActionDock({
  onRead,
  onDiscard,
  onBookmark,
  onShare,
  disabled = false,
}: CardActionDockProps) {
  // 与详情页完全一致的按钮样式
  const circleBtn =
    'p-3 rounded-full bg-white/90 shadow-lg hover:bg-gray-50 transition-all duration-200 ' +
    'disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center'

  return (
    <div className="px-4 sm:px-6 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+8px)]">
      <div className="flex items-center gap-3">
        {/* 忽略 */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onDiscard}
          disabled={disabled}
          className={circleBtn}
          aria-label="忽略"
        >
          <XMarkIcon className="w-7 h-7 text-gray-700" />
        </motion.button>

        {/* 更多·详细阅读（主 CTA） */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onRead}
          disabled={disabled}
          className="flex-1 h-12 rounded-full bg-blue-600 text-white shadow-lg
                     hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed
                     flex items-center justify-center gap-2 px-5 sm:px-6 transition-colors"
          aria-label="更多·详细阅读"
        >
          <span className="font-medium">更多·详细阅读</span>
          <ArrowRightIcon className="h-5 w-5" />
        </motion.button>

        {/* 收藏 */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onBookmark}
          disabled={disabled}
          className={circleBtn}
          aria-label="收藏"
        >
          <StarOutline className="w-7 h-7 text-gray-700" />
        </motion.button>

        {/* 转发 */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onShare}
          disabled={disabled}
          className={circleBtn}
          aria-label="转发"
        >
          <ShareIcon className="w-7 h-7 text-gray-700" />
        </motion.button>
      </div>
    </div>
  )
}