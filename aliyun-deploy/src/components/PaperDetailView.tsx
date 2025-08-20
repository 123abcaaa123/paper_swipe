'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { ArrowLeftIcon, XMarkIcon, StarIcon as StarOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarSolid } from '@heroicons/react/24/solid'
import { Paper } from '@/types/paper'
import { usePaperStore } from '@/lib/store'
import TikTokActionButtons from '@/components/TikTokActionButtons'

interface PaperDetailViewProps {
  paper: Paper
  onClose: () => void
  onDiscard?: () => void
  onBookmarkAndNext?: () => void
}

export default function PaperDetailView({ paper, onClose, onDiscard, onBookmarkAndNext }: PaperDetailViewProps) {
  const { likedPapers, toggleLike, swipeLeft } = usePaperStore()
  const isBookmarked = likedPapers?.has(paper.id) || false // 使用全局状态
  const [actionTriggered, setActionTriggered] = useState<'discard' | 'bookmark' | null>(null)
  const [reportEvaluation, setReportEvaluation] = useState<'good' | 'average' | 'poor' | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [selectedIssues, setSelectedIssues] = useState<string[]>([])
  const [customFeedback, setCustomFeedback] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)
  const [canDoubleClick, setCanDoubleClick] = useState(false) // 防止立即双击返回
  const controls = useAnimationControls()
  const detailRef = useRef<HTMLDivElement>(null)
  

  // 入场动画和防误触
  useEffect(() => {
    controls.start({ opacity: 1, scale: 1 })
    // 延迟500ms后才允许双击返回，防止误触
    const timer = setTimeout(() => {
      setCanDoubleClick(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [controls])

  // 处理忽略
  const handleDiscard = () => {
    // 如果已经收藏，先取消收藏
    if (isBookmarked) {
      toggleLike(paper.id)
    }
    
    setActionTriggered('discard')
    controls.start({ 
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.25 }
    }).then(() => {
      if (onDiscard) {
        onDiscard()
      } else {
        swipeLeft(paper.id)
        onClose()
      }
    })
  }

  // 处理收藏
  const handleBookmark = () => {
    setActionTriggered('bookmark')
    const wasBookmarked = isBookmarked
    toggleLike(paper.id)
    
    setTimeout(() => {
      setActionTriggered(null)
      if (!wasBookmarked && onBookmarkAndNext) {
        // 只有从未收藏变为收藏时，才切换到下一张
        onBookmarkAndNext()
      }
      // 取消收藏时，不做任何操作，留在详情页
    }, 300)
  }

  // 处理分享
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ 
          title: paper.title, 
          text: `推荐一篇论文：${paper.title}`,
          url: paper.oaLink || `https://doi.org/${paper.doi}` || window.location.href
        })
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(`推荐一篇论文：${paper.title} ${paper.oaLink || ''}`)
      }
    } catch (error) {
      console.log('Share failed:', error)
    }
  }





  const formatCitations = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`
    return count.toString()
  }

  // 生成详细的论文信息
  const generateDetailedContent = (paper: Paper) => {
    return {
      summary: `本文提出了 ${paper.title.includes('Transformer') ? 'Transformer' : '一种新的'} 架构，这是一个突破性的工作，对${paper.venue?.includes('NLP') || paper.title.includes('Language') ? '自然语言处理' : '深度学习'}领域产生了深远影响。`,
      
      background: `在${paper.year}年之前，大多数序列到序列的模型都依赖于循环神经网络（RNN）或卷积神经网络（CNN）。这些模型在处理长序列时存在并行化困难和梯度消失等问题。本工作的motivation是寻找一种更高效、更并行化的架构来解决这些问题。`,
      
      methodology: [
        {
          title: "核心创新",
          content: "完全基于注意力机制的架构设计，摒弃了传统的循环和卷积操作。"
        },
        {
          title: "自注意力机制",
          content: "通过计算序列中每个位置与所有位置的关联度，实现了全局信息的高效捕获。"
        },
        {
          title: "多头注意力",
          content: "将注意力机制分解为多个'头'，每个头关注不同的表示子空间，增强了模型的表达能力。"
        },
        {
          title: "位置编码",
          content: "由于缺乏序列的内在顺序信息，引入了位置编码来为模型提供位置感知能力。"
        }
      ],
      
      experiments: `在WMT 2014英德翻译任务上，该模型达到了28.4 BLEU分数，超越了当时所有现有模型。在英法翻译任务上也取得了41.8 BLEU的state-of-the-art结果。更重要的是，训练时间相比之前的最佳模型减少了数倍。`,
      
      impact: `这项工作的影响是革命性的。它不仅在机器翻译领域取得了突破，更是为后续的BERT、GPT等预训练模型奠定了基础。Transformer架构现已成为自然语言处理的标准架构，几乎所有的大型语言模型都基于这一设计。`,
      
      limitations: [
        "对于非常长的序列，注意力机制的计算复杂度仍然较高",
        "位置编码的设计可能限制了模型对超长序列的泛化能力",
        "缺乏对层次化结构信息的显式建模"
      ],
      
      futureWork: "该工作为后续研究开辟了多个方向：稀疏注意力机制的研究、更好的位置编码方法、以及将Transformer应用到其他领域如计算机视觉等。"
    }
  }

  const detailContent = generateDetailedContent(paper)

  return (
    <>
    <motion.div
      ref={detailRef}
      initial={{ opacity: 0, scale: 0.95 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 bg-white dark:bg-gray-900 z-50 overflow-hidden"
      animate={controls}
      onDoubleClick={() => canDoubleClick && onClose()}
    >
      {/* 内容层 */}
      <div className="h-full">
        {/* 内容滚动容器 */}
        <div className="h-full overflow-y-auto webkit-momentum overscroll-contain">


      {/* 点赞动画样式 */}
      <style jsx global>{`
        @keyframes likeHeart {
          0% {
            transform: translate(-50%, -50%) scale(0) rotate(-10deg);
            opacity: 0;
          }
          15% {
            transform: translate(-50%, -50%) scale(1.3) rotate(5deg);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -180%) scale(1.2) rotate(15deg);
            opacity: 0;
          }
        }
        
        @keyframes likeCount {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
          }
          20% {
            transform: translateY(-10px) scale(1.2);
            opacity: 1;
          }
          100% {
            transform: translateY(-60px) scale(1);
            opacity: 0;
          }
        }
        
        .like-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        
        .like-count {
          color: #3b82f6;
          font-size: 24px;
          font-weight: bold;
          animation: likeCount 1.5s ease-out forwards;
        }
        
        .like-heart-icon {
          color: #ef4444;
          animation: likeHeart 1.5s ease-out forwards;
        }
        
        .like-animation-container {
          pointer-events: none;
        }
      `}</style>

      {/* Content */}
      <div className="px-4 py-6 max-w-4xl mx-auto">
        {/* Title & Meta */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight mb-4">
            {paper.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <span>{paper.publishedAt || paper.year}</span>
            {paper.venue && <span>• {paper.venue}</span>}
            <span>• {formatCitations(paper.citations)} 引用</span>
            {paper.isOA && <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">开源</span>}
          </div>
          
          <div className="text-sm text-gray-700">
            <strong>作者：</strong>
            {paper.authors.map(author => author.name).join(', ')}
          </div>
        </div>

        {/* Summary */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">论文概述</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {detailContent.summary}
          </p>
        </section>

        {/* Background */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">研究背景</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {detailContent.background}
          </p>
        </section>

        {/* Methodology */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">核心方法</h2>
          <div className="space-y-6">
            {detailContent.methodology.map((method, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{method.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{method.content}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experiments */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">实验结果</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {detailContent.experiments}
          </p>
        </section>

        {/* Impact */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">学术影响</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {detailContent.impact}
          </p>
        </section>

        {/* Limitations */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">局限性</h2>
          <ul className="space-y-2">
            {detailContent.limitations.map((limitation, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                <span className="text-gray-400 dark:text-gray-500 mt-1">•</span>
                <span>{limitation}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Future Work */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">未来方向</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {detailContent.futureWork}
          </p>
        </section>

        {/* Abstract */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">原文摘要</h2>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">
              {paper.abstract}
            </p>
          </div>
        </section>

        {/* Report Evaluation */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">解读报告评价</h2>
          
          {!reportEvaluation ? (
            <div className="space-y-3">
              <p className="text-gray-600 dark:text-gray-400 mb-4">您对这份解读报告的质量评价如何？</p>
              <div className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setReportEvaluation('good')
                    setFeedbackSubmitted(true) // 好评直接标记为已提交
                    setShowSuccess(true)
                    setTimeout(() => setShowSuccess(false), 2000)
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                  好评
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setReportEvaluation('average')
                    setShowFeedback(true)
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  一般般
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setReportEvaluation('poor')
                    setShowFeedback(true)
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
                  </svg>
                  很差
                </motion.button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* 评价结果框 */}
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <p className="text-gray-700 font-medium">
                    {reportEvaluation === 'good' ? '✅ 好评' : reportEvaluation === 'average' ? '📝 一般般' : '❌ 很差'}
                  </p>
                  <button
                    onClick={() => {
                      setReportEvaluation(null)
                      setShowFeedback(false)
                      setSelectedIssues([])
                      setFeedbackSubmitted(false)
                    }}
                    className="text-sm text-gray-500 hover:text-blue-600 hover:underline"
                  >
                    重新评价
                  </button>
                </div>
                
                {/* 反馈信息 */}
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-sm text-gray-600"
                >
                  {reportEvaluation === 'good' 
                    ? '🙏 感谢您的鼓励！我们会继续优化解读质量。' 
                    : '💪 感谢您的反馈！我们会努力改进解读报告。'}
                </motion.p>
              </div>
              
              {/* 忽略/收藏按钮 - 独立框，只在提交反馈后显示 */}
              {feedbackSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleDiscard()
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-white text-gray-700 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5" />
                    <span className="font-medium">忽略论文</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      const wasBookmarked = isBookmarked
                      toggleLike(paper.id)
                      setTimeout(() => {
                        if (!wasBookmarked && onBookmarkAndNext) {
                          // 只有从未收藏变为收藏时，才切换到下一张
                          onBookmarkAndNext()
                        }
                        // 取消收藏时，不做任何操作，留在详情页
                      }, 500)
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-yellow-50 text-yellow-700 border-2 border-yellow-400 rounded-lg hover:bg-yellow-100 transition-colors"
                  >
                    <StarSolid className="w-5 h-5" />
                    <span className="font-medium">收藏论文</span>
                  </motion.button>
                </motion.div>
              )}
            </div>
          )}
          
          {/* Feedback Modal */}
          {showFeedback && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg"
            >
              <h3 className="font-medium text-gray-900 mb-3">
                {reportEvaluation === 'average' ? '📝 解读报告哪些方面可以改进？' : '❌ 解读报告哪些方面存在严重问题？'}
              </h3>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                  { id: 'summary', label: '概述不准确', icon: '📝' },
                  { id: 'background', label: '背景介绍不足', icon: '📖' },
                  { id: 'method', label: '方法解释不清', icon: '🔬' },
                  { id: 'results', label: '结果总结有误', icon: '📊' },
                  { id: 'impact', label: '影响评估不当', icon: '💡' },
                  { id: 'readability', label: '可读性差', icon: '📚' },
                  { id: 'accuracy', label: '信息不准确', icon: '❌' },
                  { id: 'depth', label: '深度不够', icon: '🔍' },
                  { id: 'structure', label: '结构混乱', icon: '🗂️' },
                  { id: 'other', label: '其他问题', icon: '❔' }
                ].map((issue) => (
                  <motion.label 
                    key={issue.id} 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                      selectedIssues.includes(issue.id) 
                        ? 'bg-blue-100 border-blue-300 border' 
                        : 'bg-white border-gray-200 border hover:bg-gray-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedIssues.includes(issue.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedIssues([...selectedIssues, issue.id])
                        } else {
                          setSelectedIssues(selectedIssues.filter(i => i !== issue.id))
                        }
                      }}
                      className="sr-only"
                    />
                    <span className="text-lg">{issue.icon}</span>
                    <span className="text-sm text-gray-700">{issue.label}</span>
                  </motion.label>
                ))}
              </div>
              
              {/* 自定义反馈输入框 */}
              {selectedIssues.includes('other') && (
                <textarea
                  value={customFeedback}
                  onChange={(e) => setCustomFeedback(e.target.value)}
                  placeholder="请详细描述其他问题..."
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              )}
              
              <div className="mt-4 flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    // 保存反馈
                    console.log('Report Feedback:', { 
                      reportEvaluation, 
                      issues: selectedIssues,
                      customFeedback: selectedIssues.includes('other') ? customFeedback : ''
                    })
                    setShowFeedback(false)
                    setFeedbackSubmitted(true) // 标记反馈已提交
                  }}
                  disabled={selectedIssues.length === 0 || (selectedIssues.includes('other') && !customFeedback.trim())}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  提交反馈
                </motion.button>
                <button
                  onClick={() => {
                    setShowFeedback(false)
                    setSelectedIssues([])
                    setCustomFeedback('')
                    // 跳过时不显示忽略/收藏按钮
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  跳过
                </button>
              </div>
            </motion.div>
          )}
          
          {/* Quick Links and Actions */}
          <div className="mt-6 pt-6">
            <div className="flex flex-wrap gap-3 mb-4">
              {paper.oaLink && (
                <a
                  href={paper.oaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  📄 查看PDF
                </a>
              )}
              {paper.doi && (
                <a
                  href={`https://doi.org/${paper.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:underline"
                >
                  🔗 DOI: {paper.doi}
                </a>
              )}
            </div>
            
            {/* 推荐按钮 */}
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // 收藏论文 - 点亮右侧收藏按钮
                  setActionTriggered('bookmark')
                  const wasBookmarked = isBookmarked
                  toggleLike(paper.id)
                  
                  // 分享逻辑 - 添加错误处理
                  if (navigator.share) {
                    navigator.share({
                      title: paper.title,
                      text: `推荐一篇精彩论文：${paper.title}`,
                      url: paper.oaLink || window.location.href
                    }).catch((err) => {
                      console.log('Share cancelled or failed:', err)
                    })
                  } else if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(`推荐一篇精彩论文：${paper.title} ${paper.oaLink || ''}`).catch((err) => {
                      console.log('Copy to clipboard failed:', err)
                    })
                  }
                  
                  // 延迟0.5秒后根据收藏状态决定行为
                  setTimeout(() => {
                    if (!wasBookmarked && onBookmarkAndNext) {
                      // 只有从未收藏变为收藏时，才切换到下一张
                      onBookmarkAndNext()
                    }
                    // 取消收藏时，不做任何操作，留在详情页
                  }, 500)
                }}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg"
              >
                <span className="text-lg">📚</span>
                <span className="font-medium">收藏此文来阅读</span>
                <span className="text-lg">✨</span>
              </motion.button>
            </div>
          </div>
        </section>
        
        {/* 双击提示 - 页面底部 */}
        <div className="mt-12 pb-6 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            双击退出详细阅读
          </p>
        </div>
      </div>
        </div>
      </div>
      
      {/* 返回按钮 - 直接渲染，不使用Portal */}
      <button
        onClick={onClose}
        className="fixed top-4 left-4 z-50 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
        aria-label="返回"
      >
        <ArrowLeftIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          双击页面返回
        </span>
      </button>

    </motion.div>
      
      {/* 使用共享的抖音风格按钮组件 - 移到动画容器外部 */}
      <TikTokActionButtons
        onBookmark={handleBookmark}
        onShare={handleShare}
        onDiscard={handleDiscard}
        isBookmarked={isBookmarked}
        showLike={false}
        actionTriggered={actionTriggered}
      />
    </>
  )
}