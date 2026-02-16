'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp } from 'lucide-react'

const PHASES = [
  {
    id:1,
    title:'Planning Phase',
    time:'1-2 months',
    icon:'📋',
    items:[
      'Finalize floor plan',
      'Get approvals',
      'Select contractor',
      'Cost estimation & BOQ',
      'Material planning'
    ]
  },
  {
    id:2,
    title:'Foundation',
    time:'1-2 months',
    icon:'🏗️',
    items:[
      'Soil test',
      'Excavation',
      'Footing & PCC',
      'Foundation casting',
      'Waterproofing'
    ]
  },
  {
    id:3,
    title:'Structure',
    time:'3-4 months',
    icon:'🏢',
    items:[
      'Column & beam',
      'Slab casting',
      'Brickwork',
      'Plastering',
      'Staircase'
    ]
  },
  {
    id:4,
    title:'Finishing',
    time:'2-3 months',
    icon:'🎨',
    items:[
      'Flooring',
      'Electrical',
      'Plumbing',
      'Paint',
      'Doors & windows'
    ]
  },
  {
    id:5,
    title:'Handover',
    time:'1 month',
    icon:'🏠',
    items:[
      'Final inspection',
      'Snag fixing',
      'Deep cleaning',
      'Registry & move-in'
    ]
  }
]

export default function RoadmapPage(){

  const [open,setOpen]=useState<number|null>(1)

  return(
    <main className="min-h-screen bg-white">
      <Navbar/>

      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* HEADER */}
        <h1 className="text-4xl font-bold mb-2">
          🧠 AI Construction Roadmap
        </h1>

        <p className="text-gray-600 mb-6">
          Step-by-step AI guidance to build your house without delays & cost overruns
        </p>

        {/* AI INSIGHT */}
        <Card className="p-6 mb-8 bg-black text-white">
          <h3 className="text-lg font-bold mb-2">BharatAI Project Intelligence</h3>
          <p className="text-sm text-gray-300">
            Based on Indian construction data, most house projects face 
            <b> cost overruns in finishing stage</b> and <b>timeline delays of 2-4 months</b>.
            Proper planning & contractor monitoring recommended.
          </p>
        </Card>

        {/* PHASES */}
        <div className="space-y-4">
          {PHASES.map(p=>(
            <Card key={p.id} className="border overflow-hidden">
              
              <button
                onClick={()=>setOpen(open===p.id?null:p.id)}
                className="w-full p-6 flex justify-between items-center bg-gray-50 hover:bg-gray-100"
              >
                <div className="flex items-center gap-4 text-left">
                  <span className="text-3xl">{p.icon}</span>
                  <div>
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                    <p className="text-sm text-gray-500">{p.time}</p>
                  </div>
                </div>

                {open===p.id ? <ChevronUp/>:<ChevronDown/>}
              </button>

              {open===p.id && (
                <div className="p-6 bg-white border-t">
                  <ul className="space-y-2 text-sm text-gray-700">
                    {p.items.map((i,idx)=>(
                      <li key={idx}>✓ {i}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* RISK METER */}
        <Card className="mt-10 p-6 bg-gradient-to-br from-red-50 to-orange-50 border">
          <h3 className="font-semibold text-lg mb-3">⚠ AI Risk Prediction</h3>

          <div className="space-y-2 text-sm text-gray-700">
            <p>• Cost overrun risk: <b className="text-red-600">Medium (35%)</b></p>
            <p>• Delay probability: <b className="text-orange-600">High in finishing stage</b></p>
            <p>• Contractor dispute risk: <b className="text-yellow-600">Moderate</b></p>
            <p>• Suggested extra budget buffer: <b>₹3–5 lakh</b></p>
          </div>
        </Card>

        {/* FINAL CTA */}
        <Card className="mt-10 p-8 text-center bg-blue-600 text-white">
          <h3 className="text-2xl font-bold mb-2">
            Build Smart. Avoid Losses.
          </h3>
          <p className="text-blue-100 mb-4">
            NIWAS AI helps homeowners plan construction like a civil engineer.
          </p>
          <Button className="bg-white text-black font-semibold">
            Start Planning
          </Button>
        </Card>

      </div>
    </main>
  )
}
