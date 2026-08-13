import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { ChatMessage } from '../types'

interface AIChatProps {
  repoName: string
  messages: ChatMessage[]
  promptSuggestions?: string[]
  onSend: (prompt: string) => Promise<void>
}

export function AIChat({ repoName, messages, promptSuggestions = [], onSend }: AIChatProps) {
  const [input, setInput] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!input.trim() || submitting) return

    setSubmitting(true)
    await onSend(input.trim())
    setInput('')
    setSubmitting(false)
  }

  return (
    <div className="ai-chat-card">
      <div className="ai-chat-card__header">
        <div>
          <h3>Ask RepoLens AI</h3>
          <p>AI understands this repository</p>
        </div>
        <div className="repo-pill">{repoName}</div>
      </div>

      <div className="prompt-suggestions">
        {promptSuggestions.map((suggestion) => (
          <button key={suggestion} type="button" className="suggestion-pill" onClick={() => setInput(suggestion)}>
            {suggestion}
          </button>
        ))}
      </div>

      <div className="chat-thread">
        {messages.map((message) => (
          <div key={message.id} className={message.role === 'user' ? 'chat-message user' : 'chat-message assistant'}>
            <div className="chat-bubble">
              <p>{message.text}</p>
              {message.fileRefs && message.fileRefs.length > 0 && (
                <div className="chat-files">
                  {message.fileRefs.map((file) => (
                    <span key={file} className="file-ref">{file}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="chat-input-row">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about architecture, testing, security, or dependencies..."
        />
        <button type="button" className="primary-button" onClick={handleSubmit} disabled={submitting}>
          <Sparkles size={14} />
          {submitting ? 'Thinking...' : 'Ask'}
        </button>
      </div>
    </div>
  )
}
