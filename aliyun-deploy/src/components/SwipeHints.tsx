'use client'

import { motion } from 'framer-motion'

interface SwipeHintsProps {
  className?: string
}

export default function SwipeHints({ className = '' }: SwipeHintsProps) {
  return (
    <div className={`grid grid-cols-2 gap-4 ${className}`}>
      {/* Left - Discard */}
      <motion.div
        className="flex items-center gap-2 text-red-500"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="text-2xl">👈</div>
        <div className="text-sm">
          <div className="font-medium">左滑丢弃</div>
          <div className="text-xs text-gray-500">不相关的论文</div>
        </div>
      </motion.div>

      {/* Right - Like */}
      <motion.div
        className="flex items-center gap-2 text-green-500"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="text-2xl">👉</div>
        <div className="text-sm">
          <div className="font-medium">右滑收藏</div>
          <div className="text-xs text-gray-500">感兴趣的论文</div>
        </div>
      </motion.div>

      {/* Up - Must Read */}
      <motion.div
        className="flex items-center gap-2 text-yellow-500"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-2xl">👆</div>
        <div className="text-sm">
          <div className="font-medium">上滑必读</div>
          <div className="text-xs text-gray-500">重要的论文</div>
        </div>
      </motion.div>

      {/* Down - Skip */}
      <motion.div
        className="flex items-center gap-2 text-gray-500"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="text-2xl">👇</div>
        <div className="text-sm">
          <div className="font-medium">下滑跳过</div>
          <div className="text-xs text-gray-500">暂时跳过</div>
        </div>
      </motion.div>

      {/* Keyboard shortcuts */}
      <motion.div
        className="col-span-2 mt-4 p-3 bg-gray-50 rounded-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-xs text-gray-600 text-center">
          <div className="font-medium mb-1">键盘快捷键</div>
          <div className="flex justify-center gap-4">
            <span><kbd className="px-1 bg-white rounded border">H</kbd> 左滑</span>
            <span><kbd className="px-1 bg-white rounded border">L</kbd> 右滑</span>
            <span><kbd className="px-1 bg-white rounded border">K</kbd> 上滑</span>
            <span><kbd className="px-1 bg-white rounded border">J</kbd> 下滑</span>
            <span><kbd className="px-1 bg-white rounded border">Space</kbd> 必读</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}