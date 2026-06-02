import { useState } from 'react'
import BubbleMemo from './BubbleMemo'
import MemoDetail from './MemoDetail'
import './MemoBoard.css'

// App.jsxからmemosとsetMemosをpropsとして受け取る
function MemoBoard({ memos, setMemos }) {
  const [selectedMemo, setSelectedMemo] = useState(null)

  const addMemo = () => {
    const newMemo = {
      id: Date.now(),
      title: '新しいメモ',
      content: '',
      date: '',
    }
    setMemos([...memos, newMemo])
  }

  const updateMemo = (updated) => {
    setMemos(memos.map(m => m.id === updated.id ? updated : m))
    setSelectedMemo(updated)
  }

  const deleteMemo = (id) => {
    setMemos(memos.filter(m => m.id !== id))
    setSelectedMemo(null)
  }

  return (
    <div className="memo-board">
      <div className="bubbles-area">
        {memos.map(memo => (
          <BubbleMemo
            key={memo.id}
            memo={memo}
            onClick={() => setSelectedMemo(memo)}
          />
        ))}
        <button className="add-bubble" onClick={addMemo}>＋</button>
      </div>

      {selectedMemo && (
        <MemoDetail
          memo={selectedMemo}
          onUpdate={updateMemo}
          onDelete={deleteMemo}
          onClose={() => setSelectedMemo(null)}
        />
      )}
    </div>
  )
}

export default MemoBoard