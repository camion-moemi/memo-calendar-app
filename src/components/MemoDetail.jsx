import { useState } from 'react'
import { motion } from 'framer-motion'
import './MemoDetail.css'

function MemoDetail({ memo, onUpdate, onDelete, onClose }) {
  // 編集中の内容をローカルで管理
  const [title, setTitle]     = useState(memo.title)
  const [content, setContent] = useState(memo.content)
  const [date, setDate]       = useState(memo.date)

  const handleSave = () => {
    onUpdate({ ...memo, title, content, date })
  }

  return (
    // 背景の暗いオーバーレイ
    <div className="detail-overlay" onClick={onClose}>
      {/* クリックがパネル内で止まるように stopPropagation */}
      <motion.div
        className="detail-panel"
        onClick={e => e.stopPropagation()}
        // シャボン玉が広がるようなアニメーション
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1,   opacity: 1 }}
        exit={{   scale: 0.5, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      >
        <button className="close-btn" onClick={onClose}>✕</button>

        <input
          className="detail-title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="タイトル"
        />

        <textarea
          className="detail-content"
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="メモの内容を入力..."
        />

        {/* 日時設定（カレンダーに反映される） */}
        <label className="detail-label">📅 日時設定</label>
        <input
          type="datetime-local"
          className="detail-date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <div className="detail-actions">
          <button className="save-btn" onClick={handleSave}>保存</button>
          <button className="delete-btn" onClick={() => onDelete(memo.id)}>削除</button>
        </div>
      </motion.div>
    </div>
  )
}

export default MemoDetail