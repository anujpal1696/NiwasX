'use client'

import { useState, useRef, useEffect } from 'react'
import Navbar from '@/components/navbar'
import { Send, Mic, Bot, User, Sparkles } from 'lucide-react'

export default function BharatAIPage() {

  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "👋 Namaste! I'm BharatAI — your personal AI Civil Engineer.\nAsk anything about construction costs, planning, Vastu, contractors, or materials in India.",
    },
  ])

  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // ================= SEND MESSAGE TO BACKEND =================
  const send = async () => {
    if (!input.trim()) return

    const q = input.trim()

    setMessages(prev => [...prev, { role: 'user', text: q }])
    setInput('')
    setIsLoading(true)

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: q }),
      })

      const data = await res.json()

      setMessages(prev => [
        ...prev,
        { role: 'bot', text: data.reply }
      ])

    } catch (err) {
      setMessages(prev => [
        ...prev,
        { role: 'bot', text: "⚠ Backend not running. Start FastAPI server." }
      ])
    }

    setIsLoading(false)
  }

  // ================= REAL VOICE INPUT =================
  const voice = () => {
    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition

      if (!SpeechRecognition) {
        alert("Voice not supported. Use Chrome browser.")
        return
      }

      const recognition = new SpeechRecognition()
      recognition.lang = "en-IN"
      recognition.continuous = false
      recognition.interimResults = false

      setListening(true)
      recognition.start()

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setListening(false)
      }

      recognition.onerror = () => setListening(false)
      recognition.onend = () => setListening(false)

    } catch {
      setListening(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0f] to-black text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-3 mb-3">
            <Sparkles className="text-blue-500 h-8 w-8" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Bharat<span className="text-blue-500">AI</span>
            </h1>
          </div>
          <p className="text-lg text-gray-400 font-medium">
            Intelligent Civil Engineering Assistant
          </p>
        </div>

        {/* Chat Box */}
        <div className="bg-black/40 backdrop-blur-xl border border-white/5 rounded-3xl shadow-2xl p-5 sm:p-7 h-[70vh] flex flex-col">

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-6 pr-2">
            {messages.map((m:any, i)=>(
              <div key={i} className={`flex items-start gap-4 ${m.role==='user'?'justify-end':'justify-start'}`}>
                
                {m.role==='bot' && (
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                    <Bot size={18}/>
                  </div>
                )}

                <div className={`max-w-[80%] px-5 py-3.5 rounded-2xl ${
                  m.role==='user'
                  ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-none'
                  : 'bg-[#111111]/90 border border-gray-800 text-gray-100 rounded-bl-none'
                }`}>
                  {m.text}
                </div>

                {m.role==='user' && (
                  <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
                    <User size={18}/>
                  </div>
                )}

              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-3">
                <Bot size={18}/>
                <p className="text-gray-400 text-sm">AI thinking...</p>
              </div>
            )}

            <div ref={bottomRef}/>
          </div>

          {/* Input */}
          <div className="mt-6 flex items-center gap-3 bg-[#0d0d0d]/80 border border-gray-800 rounded-2xl p-2 pl-4">
            <input
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              onKeyDown={(e)=> e.key==='Enter' && send()}
              placeholder="Ask about cost, contractor, planning..."
              className="flex-1 bg-transparent outline-none text-gray-100 py-3"
            />

            <button
              onClick={voice}
              className={`p-3 rounded-xl ${
                listening ? 'bg-red-600 animate-pulse' : 'bg-gray-800'
              }`}
            >
              <Mic size={20}/>
            </button>

            <button
              onClick={send}
              disabled={isLoading || !input.trim()}
              className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600"
            >
              <Send size={20}/>
            </button>
          </div>
        </div>

        {/* Suggestions */}
        <div className="mt-8 flex flex-wrap gap-2 justify-center">
          {[
            "Cost for 1200 sqft house?",
            "How to save money?",
            "Contractor overcharging?",
            "Budget for G+1 house?"
          ].map((q,i)=>(
            <button key={i}
              onClick={()=>setInput(q)}
              className="text-sm px-4 py-2 rounded-full border border-gray-700 bg-black/40"
            >
              {q}
            </button>
          ))}
        </div>

      </div>
    </main>
  )
}
