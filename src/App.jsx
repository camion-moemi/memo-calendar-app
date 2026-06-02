import { useState, useEffect } from 'react'
import MemoBoard from './components/MemoBoard'
import CalendarView from './components/CalendarView'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('memo')

  // localStorageからメモを読み込む（アプリ起動時に1回だけ実行）
  // C言語で言うとファイルからfreadでデータを読み込む処理
  const [memos, setMemos] = useState(() => {
    const saved = localStorage.getItem('memos')
    if (saved) {
      return JSON.parse(saved)  // JSON文字列 → JavaScriptの配列に変換
    }
    // 初回起動時のサンプルデータ
    return [
      { id: 1, title: 'サンプルメモ1', content: 'ここにメモの内容', date: '' },
      { id: 2, title: 'サンプルメモ2', content: '買い物リスト',     date: '' },
      { id: 3, title: 'アイデア',      content: 'アプリのアイデア', date: '' },
    ]
  })

  // memosが変わるたびにlocalStorageに保存する
  // C言語で言うとデータが変わるたびにfwriteで書き込む処理
  useEffect(() => {
    localStorage.setItem('memos', JSON.stringify(memos))
  }, [memos])  // [memos]は「memosが変わったときだけ実行」という意味

  return (
    <div>
      <header className="app-header">
        <span className="app-title">📝 メモカレンダー</span>
        <nav className="menu-tabs">
          <button
            className={`menu-tab ${activeTab === 'memo' ? 'active' : ''}`}
            onClick={() => setActiveTab('memo')}
          >
            メモ帳
          </button>
          <button
            className={`menu-tab ${activeTab === 'calendar' ? 'active' : ''}`}
            onClick={() => setActiveTab('calendar')}
          >
            カレンダー
          </button>
        </nav>
      </header>

      <main className="app-content">
        {activeTab === 'memo' && (
          <MemoBoard memos={memos} setMemos={setMemos} />
        )}
        {activeTab === 'calendar' && (
          <CalendarView memos={memos} />
        )}
      </main>
    </div>
  )
}

export default App
