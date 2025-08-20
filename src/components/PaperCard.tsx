'use client'

import React, { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Paper } from '@/types/paper'
import ReasonFeedback from './ReasonFeedback'
import { usePaperStore } from '@/lib/store'

// 根据论文内容生成独特的主张、新意、成果和推荐理由
function getPaperHighlights(paper: Paper) {
  const title = paper.title.toLowerCase()
  const authors = paper.authors.map(a => a.name.toLowerCase()).join(' ')
  
  // Attention Is All You Need
  if (title.includes('attention') && title.includes('all you need')) {
    return {
      claim: '提出了 Transformer 架构，基于自注意力机制的序列建模方法',
      novelty: '完全摒弃递归和卷积，仅依靠注意力机制进行序列处理',
      achievement: '在机器翻译任务上达到新的 SOTA，显著提升训练效率',
      reason: '因你最近关注了多篇序列建模和注意力机制相关论文'
    }
  }
  
  // BERT
  if (title.includes('bert') || title.includes('bidirectional')) {
    return {
      claim: '提出双向编码器表示，通过掩码语言建模进行预训练',
      novelty: '首次实现真正的双向上下文理解，突破单向限制',
      achievement: '在11个NLP任务上刷新记录，开启预训练语言模型时代',
      reason: '根据你对语言表示学习和预训练模型的兴趣推荐'
    }
  }
  
  // GPT
  if (title.includes('gpt') || title.includes('generative') || title.includes('language model')) {
    return {
      claim: '展示无监督预训练+有监督微调的强大潜力',
      novelty: '证明大规模语言建模可以学习通用语言表示',
      achievement: '多任务理解能力显著提升，为后续GPT系列奠定基础',
      reason: '基于你对生成式语言模型和多任务学习的研究偏好'
    }
  }
  
  // ResNet
  if (title.includes('resnet') || title.includes('residual') || title.includes('deep residual')) {
    return {
      claim: '引入残差连接解决深度神经网络退化问题',
      novelty: '通过跳跃连接让网络学习残差映射而非直接映射',
      achievement: 'ImageNet分类错误率降至3.57%，超越人类水平',
      reason: '你近期浏览了多篇深度网络架构优化相关文献'
    }
  }
  
  // YOLO
  if (title.includes('yolo') || title.includes('you only look once') || title.includes('real-time object')) {
    return {
      claim: '将目标检测重新定义为单一回归问题',
      novelty: '端到端实时检测，摒弃复杂的候选区域生成',
      achievement: '45fps实时检测速度，准确性接近state-of-the-art方法',
      reason: '考虑到你对计算机视觉和实时系统的关注'
    }
  }
  
  // GAN
  if (title.includes('gan') || title.includes('generative adversarial') || title.includes('adversarial network')) {
    return {
      claim: '提出生成对抗网络，通过博弈论训练生成模型',
      novelty: '生成器与判别器对抗训练，无需显式概率密度建模',
      achievement: '生成图像质量大幅提升，开创生成模型新范式',
      reason: '与你收藏的生成模型和对抗训练论文高度相关'
    }
  }
  
  // Word2Vec
  if (title.includes('word2vec') || title.includes('distributed representations') || title.includes('word embeddings')) {
    return {
      claim: '学习单词的分布式向量表示，捕获语义关系',
      novelty: '通过简单神经网络高效学习词嵌入，计算复杂度大幅降低',
      achievement: '词向量质量显著提升，"king-man+woman=queen"等语义关系',
      reason: '符合你对词向量和语义表示学习的研究兴趣'
    }
  }
  
  // VGG
  if (title.includes('vgg') || title.includes('very deep') || title.includes('small filters')) {
    return {
      claim: '系统研究卷积网络深度对性能的影响',
      novelty: '使用更小3×3卷积核构建更深网络架构',
      achievement: 'ImageNet定位和分类任务均获得优异性能',
      reason: '基于你对深度卷积网络架构设计的持续关注'
    }
  }
  
  // AlexNet
  if (title.includes('alexnet') || title.includes('imagenet classification') || title.includes('deep convolutional')) {
    return {
      claim: '证明深度卷积网络在大规模图像分类中的有效性',
      novelty: '使用ReLU激活函数和Dropout防止过拟合',
      achievement: 'ImageNet错误率降至15.3%，引发深度学习复兴',
      reason: '推荐给对深度学习历史和基础架构感兴趣的你'
    }
  }
  
  // U-Net
  if (title.includes('u-net') || title.includes('biomedical') || title.includes('segmentation')) {
    return {
      claim: '设计U型网络结构实现精确的医学图像分割',
      novelty: '结合收缩路径和扩张路径，保留细节特征',
      achievement: '在医学图像分割任务上取得突破性进展',
      reason: '匹配你对医学AI和图像分割技术的关注'
    }
  }
  
  // Dropout
  if (title.includes('dropout') || title.includes('preventing overfitting')) {
    return {
      claim: '通过随机失活神经元防止深度网络过拟合',
      novelty: '训练时随机置零部分神经元，测试时按比例缩放',
      achievement: '显著提升深度网络泛化能力，成为标准正则化技术',
      reason: '基于你对网络正则化和泛化理论的研究兴趣'
    }
  }
  
  // Batch Normalization
  if (title.includes('batch normalization') || title.includes('internal covariate')) {
    return {
      claim: '通过批量归一化解决内部协变量偏移问题',
      novelty: '在每层之间标准化输入，稳定训练过程',
      achievement: '大幅加速训练收敛，允许使用更高学习率',
      reason: '推荐给关注训练稳定性和优化技术的你'
    }
  }
  
  // Inception/GoogLeNet
  if (title.includes('inception') || title.includes('googlenet') || title.includes('going deeper')) {
    return {
      claim: '设计Inception模块实现多尺度特征提取',
      novelty: '并行使用不同大小卷积核，减少参数量',
      achievement: 'ILSVRC 2014冠军，22层网络仅5M参数',
      reason: '符合你对高效网络架构和多尺度学习的偏好'
    }
  }
  
  // Adam优化器
  if (title.includes('adam') || title.includes('adaptive moment')) {
    return {
      claim: '结合动量和自适应学习率的优化算法',
      novelty: '同时估计梯度的一阶和二阶矩，自适应调整步长',
      achievement: '成为深度学习中最广泛使用的优化器之一',
      reason: '基于你对优化算法和训练效率的持续研究'
    }
  }
  
  // 更多具体匹配...
  
  // 基于年份的不同默认内容
  const year = paper.year || 2020
  if (year >= 2020) {
    return {
      claim: '结合最新技术趋势，提出前沿解决方案',
      novelty: '融合多种先进技术，形成创新的方法论',
      achievement: '在多个评测基准上达到领先性能，推动技术边界',
      reason: '推荐这篇近期发表的前沿工作，紧跟技术发展'
    }
  } else if (year >= 2015) {
    return {
      claim: '在深度学习快速发展期提出重要贡献',
      novelty: '探索新的网络结构或训练策略，具有启发性',
      achievement: '对后续研究产生深远影响，被广泛引用和改进',
      reason: '经典深度学习论文，建议深入了解其设计思想'
    }
  } else {
    return {
      claim: '奠定领域基础，提出具有里程碑意义的方法',
      novelty: '开创性工作，为后续研究指明方向',
      achievement: '影响整个学科发展轨迹，至今仍具重要价值',
      reason: '推荐这篇奠基性论文，有助于理解领域发展脉络'
    }
  }
}

interface PaperCardProps {
  paper: Paper
  onClick?: () => void
  onDetailRead?: () => void
  isTop?: boolean
  style?: React.CSSProperties
  onSwipeNext?: () => void
}

function PaperCard({ paper, onClick, onDetailRead, isTop = true, style, onSwipeNext }: PaperCardProps) {
  const { setReasonAgree, setReasonDisagree } = usePaperStore()
  const [feedbackSelected, setFeedbackSelected] = useState<'agree' | 'irrelevant' | null>(null)
  
  // Reset feedback selection when paper changes
  useEffect(() => {
    setFeedbackSelected(null)
  }, [paper.id])
  
  // Memoize paper highlights
  const highlights = useMemo(() => getPaperHighlights(paper), [paper.title])

  const formatCitations = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`
    }
    return count.toString()
  }

  // 生成元信息行 - 使用useMemo避免重复计算
  const meta = useMemo(() => {
    const dateText = paper.publishedAt ?? String(paper.year ?? '')
    const venueText = paper.venue ? ` · ${paper.venue}` : ''
    const cite = paper.citations ?? 0
    const citeText = `${formatCitations(cite)} 引用`
    return `${dateText}${venueText} · ${citeText}`
  }, [paper.publishedAt, paper.year, paper.venue, paper.citations])


  return (
    <div
      className={`w-full h-full ${isTop ? 'z-20' : 'z-10'} ${onDetailRead ? 'cursor-pointer' : ''} gpu-accelerated`}
      style={{
        ...style,
        willChange: isTop ? 'transform' : 'auto'
      }}
      onDoubleClick={onDetailRead}
    >
      <div className={`bg-white dark:bg-gray-800 rounded-2xl h-full overflow-hidden relative ${
        isTop 
          ? 'shadow-2xl border border-gray-100/50 dark:border-gray-700/50' 
          : 'shadow-xl border border-gray-200/50 dark:border-gray-600/50'
      }`}
      style={{
        boxShadow: isTop 
          ? '0 10px 40px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' 
          : '0 8px 30px -5px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)'
      }}>

        <div className="p-5 sm:p-6 h-full flex flex-col relative">
          {/* Header */}
          <div className="flex-shrink-0 mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-tight line-clamp-2">
              {paper.title}
            </h2>
            
            {/* Authors */}
            <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-3">
              {paper.authors.slice(0, 3).map(author => author.name).join(', ')}
              {paper.authors.length > 3 && ` 等 ${paper.authors.length} 人`}
            </div>

            {/* Meta info */}
            <div className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1">
              {meta}
            </div>
          </div>

          {/* Content with thumbnail */}
          <div className="flex-1 mb-4 overflow-y-auto">
            <div className="flex gap-3">
              <div className="flex-1">
                {/* 核心要点 */}
                <ul className="space-y-3 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-200">
                  <li className="flex">
                    <span className="text-gray-400 mr-2">○</span>
                    <span><strong>主张：</strong>{highlights.claim}</span>
                  </li>
                  <li className="flex">
                    <span className="text-gray-400 mr-2">○</span>
                    <span><strong>新意：</strong>{highlights.novelty}</span>
                  </li>
                  <li className="flex">
                    <span className="text-gray-400 mr-2">○</span>
                    <span><strong>成果：</strong>{highlights.achievement}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 推荐理由区域 */}
          <div className="flex-shrink-0 border-t border-gray-100 dark:border-gray-700 pt-3 sm:pt-4">
            <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-2">
              <span className="text-gray-500 dark:text-gray-400">推荐理由：</span>
              {highlights.reason}
            </div>
            
            {/* 反馈按钮和双击提示 */}
            <div className="flex items-start justify-between">
              <ReasonFeedback
                onAgree={() => setReasonAgree(paper.id, true)}
                onIrrelevant={() => setReasonDisagree(paper.id, 'irrelevant')}
                onSelectedChange={setFeedbackSelected}
                onLongPressAgree={onDetailRead}
              />
              
              {/* 动态提示文字 */}
              {onDetailRead && (
                <div className="text-xs text-gray-400 self-end">
                  {feedbackSelected === 'agree' ? '长按进入深度阅读' : '双击进入深入阅读'}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default React.memo(PaperCard)