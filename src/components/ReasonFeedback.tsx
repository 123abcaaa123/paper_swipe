'use client'

import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid'
import { HeartIcon as HeartOutline, XMarkIcon } from '@heroicons/react/24/outline'

interface BubbleHeart {
  id: number
  x: number
  y: number
}

export default function ReasonFeedback({
  onAgree,
  onIrrelevant,
  onSelectedChange,
  onLongPressAgree
}: {
  onAgree: () => void
  onIrrelevant: () => void
  onSelectedChange?: (selected: 'agree' | 'irrelevant' | null) => void
  onLongPressAgree?: () => void
}) {
  const [selected, setSelected] = useState<'agree' | 'irrelevant' | null>(null)
  const [bubbleHearts, setBubbleHearts] = useState<BubbleHeart[]>([])
  const [mounted, setMounted] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const longPressTimer = useRef<NodeJS.Timeout | null>(null)
  const bubbleInterval = useRef<NodeJS.Timeout | null>(null)
  const heartIdCounter = useRef(0)
  const isLongPressing = useRef(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    onSelectedChange?.(selected)
  }, [selected, onSelectedChange])

  // 创建冒泡爱心
  const createBubbleHeart = () => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (!rect) {
      console.log('No button rect found')
      return
    }
    
    const id = heartIdCounter.current++
    const newHeart: BubbleHeart = {
      id,
      x: rect.left + rect.width / 2 - 10 + (Math.random() - 0.5) * 20,
      y: rect.top - 10
    }
    
    setBubbleHearts(prev => {
      const updated = [...prev, newHeart]
      console.log('Hearts array:', updated)
      return updated
    })
    
    // 2秒后移除爱心
    setTimeout(() => {
      setBubbleHearts(prev => prev.filter(h => h.id !== id))
    }, 2000)
  }

  // 处理点击
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    
    if (selected === 'agree') {
      setSelected(null)
    } else {
      setSelected('agree')
      onAgree()
      createBubbleHeart() // 点击时生成一个爱心
    }
  }

  // 处理长按开始
  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    isLongPressing.current = false
    
    // 设置长按定时器
    longPressTimer.current = setTimeout(() => {
      isLongPressing.current = true
      // 长按时自动点亮准按钮
      if (selected !== 'agree') {
        setSelected('agree')
        onAgree()
      }
      // 长按触发后开始连续生成爱心
      createBubbleHeart()
      bubbleInterval.current = setInterval(() => {
        createBubbleHeart()
      }, 150)
    }, 400)
  }

  // 处理长按结束
  const handleMouseUp = () => {
    // 清除长按定时器
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current)
      longPressTimer.current = null
    }
    // 清除爱心生成间隔
    if (bubbleInterval.current) {
      clearInterval(bubbleInterval.current)
      bubbleInterval.current = null
    }
    
    // 如果是长按结束，进入深度阅读
    if (isLongPressing.current && onLongPressAgree) {
      isLongPressing.current = false
      onLongPressAgree()
    }
  }

  return (
    <>
      <div className="flex items-center gap-2 select-none relative" onClick={(e) => e.stopPropagation()}>
        {/* 准按钮 - 可以切换 */}
        <button
          ref={buttonRef}
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${selected === 'agree' ? 'text-red-500 bg-red-50 dark:bg-red-900/20' : 'text-gray-400 dark:text-gray-500 hover:text-red-500'} transition-colors select-none`}
          aria-label="推荐理由准"
          onClick={handleClick}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchEnd={handleMouseUp}
        >
        {selected === 'agree' ? <HeartSolid className="w-3.5 h-3.5" /> : <HeartOutline className="w-3.5 h-3.5" />}
        <span>准</span>
      </button>

      <span className="text-xs text-gray-300">|</span>

      {/* 不相关按钮 */}
      <button
        className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${selected === 'irrelevant' ? 'text-gray-600 bg-gray-100 dark:bg-gray-800' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'} transition-colors`}
        aria-label="不相关"
        onClick={(e) => {
          e.stopPropagation()
          setSelected('irrelevant')
          onIrrelevant()
        }}
      >
        <XMarkIcon className="w-3.5 h-3.5" />
        <span>不相关</span>
      </button>
    </div>

    {/* 使用 Portal 渲染冒泡爱心到 body */}
    {mounted && createPortal(
      <>
        {bubbleHearts.map(heart => (
          <div
            key={heart.id}
            style={{
              position: 'fixed',
              left: heart.x,
              top: heart.y,
              pointerEvents: 'none',
              zIndex: 2147483647,
              animation: 'bubbleUp 2s ease-out forwards',
            }}
          >
            <span className="text-3xl">💗</span>
          </div>
        ))}
      </>,
      document.body
    )}
    </>
  )
}