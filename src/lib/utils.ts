import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatScore(score: number): string {
  return `${score}/100`
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-600"
  if (score >= 60) return "text-yellow-600"
  if (score >= 40) return "text-orange-600"
  return "text-red-600"
}

export function getScoreBgColor(score: number): string {
  if (score >= 80) return "bg-green-100"
  if (score >= 60) return "bg-yellow-100"
  if (score >= 40) return "bg-orange-100"
  return "bg-red-100"
}

export function getScoreBorderColor(score: number): string {
  if (score >= 80) return "border-green-200"
  if (score >= 60) return "border-yellow-200"
  if (score >= 40) return "border-orange-200"
  return "border-red-200"
}