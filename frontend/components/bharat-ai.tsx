'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { MessageCircle, X, Send } from 'lucide-react'

export default function BharatAI() {

  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')

  const [messages, setMessages] = useState<Array<{role:'user'|'bot', text:string}>>([
    { role:'bot', text:"नमस्ते 👋 I'm BharatAI — Your AI Civil Engineer.\nAsk me about construction cost, materials, or contractor cheating."}
  ])

  useEffect(()=>{
    const open = ()=> setIsOpen(true)
    window.addEventListener('openBharatAI', open)
    return ()=> window.removeEventListener('openBharatAI', open)
  },[])

  // ===== SMART FAKE AI BRAIN (for hackathon)
  const getAIResponse = (question:string)=>{
    const q = question.toLowerCase()

    if(q.includes('cost')){
      return `📊 Based on 2026 rates:
• Normal house: ₹2200–2600/sqft
• 1000 sqft house ≈ ₹22–26 lakh
• G+1 ≈ ₹45–55 lakh

💡 Tip: Steel & finishing increase cost most.`
    }

    if(q.includes('reduce')){
      return `💰 How to reduce cost:
• Use local bricks instead of branded
• Avoid overdesign in slab
• Compare 3 contractor quotes
• Buy steel yourself

Savings possible: ₹3–8 lakh`
    }

    if(q.includes('contractor') || q.includes('cheat')){
      return `🚨 Contractor Overpricing Check:

Common cheating areas:
• Steel quantity inflated
• Extra cement bags
• Fake transport cost
• High labour charges

📉 Avg people overpay: ₹2–6 lakh

Upload quote in Quote Analyzer to detect.`
    }

    if(q.includes('g+1')){
      return `🏠 Budget for G+1 house (India 2026):

Basic: ₹35–45 lakh  
Standard: ₹45–65 lakh  
Premium: ₹70 lakh+

🧠 Always keep 10% extra buffer.`
    }

    return `🧠 Civil AI Insight:
Construction cost depends on:
• City
• Soil condition
• Design
• Material quality

Try asking:
"Cost for 1000 sqft"
"Is contractor cheating?"
"How to reduce cost?"`
  }

  const sendMessage = ()=>{
    if(!input.trim()) return

    const userMsg = input
    setMessages(prev=>[...prev,{role:'user', text:userMsg}])
    setInput('')

    setTimeout(()=>{
      const reply = getAIResponse(userMsg)
      setMessages(prev=>[...prev,{role:'bot', text:reply}])
    },600)
  }

  const suggested = [
    "Cost for 1000 sqft house?",
    "How to reduce construction cost?",
    "Contractor charging too much?",
    "Budget for G+1 house?"
  ]

  return (
    <>
      {/* floating btn */}
      <button
        onClick={()=>setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg z-40"
      >
        <MessageCircle/>
      </button>

      {/* chat */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[520px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border">

          {/* header */}
          <div className="bg-black text-white p-4 rounded-t-2xl flex justify-between items-center">
            <div>
              <h3 className="font-bold">BharatAI</h3>
              <p className="text-xs text-gray-300">AI Civil Engineer</p>
            </div>
            <button onClick={()=>setIsOpen(false)}>
              <X/>
            </button>
          </div>

          {/* messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-3">
            {messages.map((m,i)=>(
              <div key={i} className={`flex ${m.role==='user'?'justify-end':'justify-start'}`}>
                <div className={`max-w-xs px-4 py-2 rounded-lg whitespace-pre-line ${
                  m.role==='user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* suggestions */}
          {messages.length<=1 && (
            <div className="p-3 border-t bg-white">
              <p className="text-xs text-gray-500 mb-2">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {suggested.map((q,i)=>(
                  <button
                    key={i}
                    onClick={()=>setInput(q)}
                    className="text-xs bg-gray-100 px-3 py-1 rounded"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* input */}
          <div className="p-3 border-t flex gap-2">
            <Input
              value={input}
              onChange={e=>setInput(e.target.value)}
              onKeyDown={e=> e.key==='Enter' && sendMessage()}
              placeholder="Ask about construction..."
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-4 rounded"
            >
              <Send size={16}/>
            </button>
          </div>

        </div>
      )}
    </>
  )
}
