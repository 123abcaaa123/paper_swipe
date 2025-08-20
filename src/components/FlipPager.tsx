'use client'

import React from 'react'
import { motion, useAnimationControls, useMotionValue, useTransform } from 'framer-motion'
import PaperCard from '@/components/PaperCard'
import { Paper } from '@/types/paper'

type FlipPagerProps = {
  current: Paper
  next?: Paper | null
  flipping: boolean
  onFlipDone?: () => void
  // 方向: 'next' 正向翻页（从右往左翻），'prev' 反向
  direction?: 'next' | 'prev'
  onOpenDetail?: (p: Paper) => void
}

export default function FlipPager({
  current,
  next,
  flipping,
  onFlipDone,
  direction = 'next',
  onOpenDetail,
}: FlipPagerProps) {
  const controls = useAnimationControls()
  const rotateY = useMotionValue(0)
  const progress = useTransform(rotateY, (v) => Math.min(1, Math.abs(v) / 180))
  const shadeOpacity = useTransform(progress, [0, 0.6, 1], [0, 0.35, 0.05])

  React.useEffect(() => {
    if (!flipping) return
    const to = direction === 'next' ? -180 : 180
    controls.start({ rotateY: to }).then(() => {
      onFlipDone?.()
      // 复位，以便下一次翻页从 0 开始
      controls.set({ rotateY: 0 })
    })
  }, [flipping, direction, controls, onFlipDone])

  const origin = direction === 'next' ? 'left center' : 'right center'

  return (
    <div className="relative w-full h-full" style={{ perspective: 1200 }}>
      {/* 背层静态：下一张（加强"翻过去就是它"的确定性） */}
      {next && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <PaperCard paper={next} isTop={false} />
        </div>
      )}

      {/* 翻页叶片 */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{
          rotateY,
          transformStyle: 'preserve-3d' as any,
          transformOrigin: origin,
          pointerEvents: flipping ? 'none' : 'auto',
        }}
        animate={controls}
        initial={{ rotateY: 0 }}
        transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {/* 正面（当前） */}
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: 'hidden' as any, transform: 'rotateY(0deg)' }}
          onClick={() => onOpenDetail?.(current)}
        >
          <PaperCard paper={current} isTop={true} />
        </div>

        {/* 反面（下一张），预置 180° 用来抵消镜像 */}
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: 'hidden' as any, transform: 'rotateY(180deg)' }}
        >
          {next ? <PaperCard paper={next} isTop={true} /> : null}
        </div>

        {/* 动态阴影（模拟纸张厚度与光照） */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: shadeOpacity,
            background:
              direction === 'next'
                ? 'linear-gradient(90deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 35%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.2))'
                : 'linear-gradient(270deg, rgba(0,0,0,0.35), rgba(0,0,0,0) 35%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.2))',
            mixBlendMode: 'multiply' as any,
          }}
        />
      </motion.div>
    </div>
  )
}