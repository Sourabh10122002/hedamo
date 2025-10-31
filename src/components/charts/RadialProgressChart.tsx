'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getScoreColor } from '@/lib/utils'

interface RadialProgressChartProps {
  score: number
  size?: number
  strokeWidth?: number
  showLabel?: boolean
  animated?: boolean
}

export default function RadialProgressChart({ 
  score, 
  size = 120, 
  strokeWidth = 8,
  showLabel = true,
  animated = true
}: RadialProgressChartProps) {
  const [animatedScore, setAnimatedScore] = useState(0)
  
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setAnimatedScore(score)
      }, 100)
      return () => clearTimeout(timer)
    } else {
      setAnimatedScore(score)
    }
  }, [score, animated])

  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference

  const scoreColor = getScoreColor(score)

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-200 dark:text-gray-600"
        />
        
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={animated ? strokeDashoffset : circumference - (score / 100) * circumference}
          strokeLinecap="round"
          className={scoreColor}
          initial={animated ? { strokeDashoffset: circumference } : undefined}
          animate={animated ? { strokeDashoffset } : undefined}
          transition={animated ? { duration: 1.5, ease: "easeOut" } : undefined}
        />
      </svg>
      
      {showLabel && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <motion.div
              className="text-4xl font-bold text-gray-900 dark:text-white leading-none"
              initial={animated ? { opacity: 0, scale: 0.5 } : undefined}
              animate={animated ? { opacity: 1, scale: 1 } : undefined}
              transition={animated ? { delay: 0.5, duration: 0.5 } : undefined}
            >
              {Math.round(animatedScore)}
            </motion.div>
            <div className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide mt-1">Score</div>
          </div>
        </div>
      )}
    </div>
  )
}