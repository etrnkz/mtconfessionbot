import { useState, useRef, useEffect } from 'react'
import './CommentForm.css'

function CommentForm({ onSubmit, replyTo, onCancelReply }) {
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '38px'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [text])

  const submit = async () => {
    const trimmed = text.trim()
    if (!trimmed || submitting) return
    setSubmitting(true)
    try {
      const ok = await onSubmit(trimmed)
      if (ok !== false) setText('')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    submit()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="comment-form">
      {replyTo && (
        <div className="reply-indicator">
          Replying to comment
          <button type="button" onClick={onCancelReply}>✕</button>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a comment..."
          maxLength={2000}
          rows={1}
        />
        <button type="submit" disabled={!text.trim() || submitting}>
          {submitting ? '...' : 'Post'}
        </button>
      </form>
    </div>
  )
}

export default CommentForm
