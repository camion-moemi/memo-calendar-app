import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import './CalendarView.css'

// memosをpropsとして受け取る（App.jsxから渡される）
function CalendarView({ memos }) {

  // メモの中から日時が設定されているものだけカレンダーのイベントに変換
  // C言語で言うと配列をループして条件に合うものだけ別の配列に入れる処理
  const events = memos
    .filter(memo => memo.date)   // dateが空でないものだけ残す
    .map(memo => ({
      id:    String(memo.id),
      title: memo.title,
      start: memo.date,          // FullCalendarはISO形式の日時をそのまま使える
    }))

  return (
    <div className="calendar-wrap">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"   // 最初は月表示
        locale="ja"                  // 日本語化
        headerToolbar={{
          left:   'prev,next today',
          center: 'title',
          right:  'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        events={events}              // メモから変換したイベントを渡す
        height="auto"
      />
    </div>
  )
}

export default CalendarView