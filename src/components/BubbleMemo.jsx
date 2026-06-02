import { motion } from 'framer-motion'
import './BubbleMemo.css'

// シャボン玉の色パターン（グラデーション）
const BUBBLE_COLORS = [
  {
    background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(180,210,255,0.5) 50%, rgba(120,170,240,0.35))',
    border: '2px solid rgba(150,190,255,0.6)',
    color: '#2a4a8a',
  },
  {
    background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(255,200,230,0.5) 50%, rgba(240,140,190,0.35))',
    border: '2px solid rgba(255,170,210,0.6)',
    color: '#8a2a5a',
  },
  {
    background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(180,255,200,0.5) 50%, rgba(120,220,150,0.35))',
    border: '2px solid rgba(150,230,170,0.6)',
    color: '#1a6a3a',
  },
  {
    background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(255,230,180,0.5) 50%, rgba(240,190,100,0.35))',
    border: '2px solid rgba(255,210,120,0.6)',
    color: '#7a5000',
  },
  {
    background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(220,180,255,0.5) 50%, rgba(180,130,240,0.35))',
    border: '2px solid rgba(200,160,255,0.6)',
    color: '#5a1a8a',
  },
]

function BubbleMemo({ memo, onClick }) {
  // メモのIDをもとに色を決める（同じメモは常に同じ色になる）
  // C言語で言うと配列のインデックス計算：id % 配列の長さ
  const colorStyle = BUBBLE_COLORS[memo.id % BUBBLE_COLORS.length]

  return (
    <motion.div
      className="bubble"
      onClick={onClick}
      style={{
        background: colorStyle.background,
        border:     colorStyle.border,
        color:      colorStyle.color,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.12, rotate: 3 }}
      whileTap={{ scale: 0.92 }}
    >
      <span className="bubble-title">{memo.title}</span>
      {memo.date && (
        <span className="bubble-date">{memo.date.slice(0, 10)}</span>
      )}
    </motion.div>
  )
}

export default BubbleMemo