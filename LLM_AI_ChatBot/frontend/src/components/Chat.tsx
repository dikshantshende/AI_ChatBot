import { useEffect, useRef, useState } from 'react'
import Message from './Message'
import ModernMessage from './ModernMessage'
import ModernChatInput from './ModernChatInput'
import ToolIndicator from './ToolIndicator'
import QuickActions from './QuickActions'
import WelcomeMessage from './WelcomeMessage'
import { chat, healthCheck, type Message as Msg } from '../lib/api'

export default function Chat({ messages, setMessages }:{messages:Msg[], setMessages:(m:Msg[])=>void}) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [responseTime, setResponseTime] = useState<number | undefined>(undefined)
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'checking'>('checking')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(()=>{
    bottomRef.current?.scrollIntoView({behavior:'smooth'})
  },[messages, loading])

  // Check API connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        await healthCheck()
        setConnectionStatus('connected')
      } catch (error) {
        console.error('API connection failed:', error)
        setConnectionStatus('disconnected')
      }
    }
    
    checkConnection()
    
    // Check connection every 30 seconds
    const interval = setInterval(checkConnection, 30000)
    return () => clearInterval(interval)
  }, [])

  async function onSend(message: string) {
    if (!message.trim() || loading) return
    
    // Check connection before sending
    if (connectionStatus === 'disconnected') {
      setMessages([...messages,
        { role:'user' as const, content: message.trim() },
        { role:'assistant', content: 'Error: Unable to connect to the server. Please check your connection and try again.' }
      ])
      return
    }
    
    const next = [...messages, { role:'user' as const, content: message.trim(), timestamp: Date.now() }]
    setMessages(next)
    setInput('')
    setLoading(true)
    setResponseTime(undefined)
    
    const startTime = Date.now()
    try {
      const res = await chat(next)
      const endTime = Date.now()
      setResponseTime(endTime - startTime)
      setConnectionStatus('connected')
      setMessages([...next, {
        role:'assistant',
        content: res.output,
        timestamp: Date.now()
      }])
    } catch (err:any) {
      const endTime = Date.now()
      setResponseTime(endTime - startTime)
      setConnectionStatus('disconnected')
      
      let errorMessage = 'Error: '
      if (err?.message?.includes('fetch')) {
        errorMessage += 'Unable to connect to the server. Please check if the backend is running.'
      } else {
        errorMessage += (err?.message || 'Unknown error occurred')
      }
      
      setMessages([...next, {
        role:'assistant',
        content: errorMessage,
        timestamp: Date.now()
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleQuickAction = (action: string) => {
    setInput(action)
    // Automatically send the message after a short delay to allow input to update
    setTimeout(() => {
      onSend(action)
    }, 100)
  }

  const hasMessages = messages.filter(m => m.role !== 'system').length > 0

  return (
    <div className="chat-wrapper">
      {/* Modern Chat Header */}
      <div className="chat-header">
        <div className="flex items-center justify-between w-full">
          <div>
            <h1 className="chat-title">AI Customer Support</h1>
            <p className="chat-subtitle">How can I help you today?</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${
              connectionStatus === 'connected' ? 'bg-green-400' :
              connectionStatus === 'disconnected' ? 'bg-red-400' :
              'bg-yellow-400'
            }`}></div>
            <span className="text-sm text-white/80">
              {connectionStatus === 'connected' ? 'Connected' :
               connectionStatus === 'disconnected' ? 'Disconnected' :
               'Connecting...'}
            </span>
          </div>
        </div>
      </div>

      {/* Modern Chat Messages Area */}
      <div className="chat-messages">
        {!hasMessages ? (
          <div className="welcome-section">
            <WelcomeMessage onActionClick={handleQuickAction} />
            <QuickActions onActionClick={handleQuickAction} />
          </div>
        ) : (
          <>
            {messages.filter(m=>m.role!=='system').map((m, i)=>(
              <div key={i} className="message-wrapper">
                <ModernMessage 
                  role={m.role as any} 
                  timestamp={m.timestamp ? new Date(m.timestamp) : new Date()}
                  responseTime={responseTime}
                >
                  {m.content}
                </ModernMessage>
                {/* Enhanced Tool Indicator */}
                {m.role === 'assistant' && <ToolIndicator content={m.content} />}
              </div>
            ))}
            {loading && (
              <div className="loading-message">
                <div className="loading-indicator">
                  <span>Thinking...</span>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={bottomRef} />
      </div>
      
      {/* Modern Chat Input Area */}
      <div className="chat-input-area">
        <ModernChatInput 
          onSend={onSend}
          loading={loading}
          input={input}
          setInput={setInput}
        />
      </div>
    </div>
  )
}
