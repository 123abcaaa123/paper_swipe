'use client'

import { motion } from 'framer-motion'
import { XMarkIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

interface ActionButtonsProps {
  onDiscard: () => void
  onMore: () => void
  disabled?: boolean
}

export default function ActionButtons({
  onDiscard,
  onMore,
  disabled = false
}: ActionButtonsProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-md px-3 sm:px-4 pt-2 sm:pt-3 pb-[calc(8px+env(safe-area-inset-bottom))] sm:pb-[calc(12px+env(safe-area-inset-bottom))] flex items-center gap-2 sm:gap-3">
        {/* 忽略 */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          disabled={disabled}
          onClick={onDiscard}
          className="flex-1 h-11 sm:h-12 rounded-xl border border-red-300 text-red-600 font-semibold bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
          aria-label="忽略"
        >
          <div className="flex items-center justify-center gap-2">
            <XMarkIcon className="w-5 h-5" />
            <span>忽略</span>
          </div>
        </motion.button>
        
        {/* 更多·详细阅读 */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          disabled={disabled}
          onClick={onMore}
          className="flex-1 h-11 sm:h-12 rounded-xl bg-blue-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
          aria-label="更多·详细阅读"
        >
          <div className="flex items-center justify-center gap-2">
            <span>更多·详细阅读</span>
            <ArrowRightIcon className="w-5 h-5" />
          </div>
        </motion.button>
      </div>
    </div>
  )
}