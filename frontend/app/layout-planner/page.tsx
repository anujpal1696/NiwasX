'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'

export default function LayoutPlannerPage() {

  const [formData, setFormData] = useState({
    plotLength:'',
    plotBreadth:'',
    floors:'G',
    bedrooms:'3',
    bathrooms:'2',
    parking:'1',
    requirements:'',
  })

  const [layoutResult,setLayoutResult]=useState<any>(null)
  const [loading,setLoading]=useState(false)

  const handleInputChange=(e:any)=>{
    const {name,value}=e.target
    setFormData(prev=>({...prev,[name]:value}))
  }

  const handleGenerateLayout = async () => {
  if(!formData.plotLength || !formData.plotBreadth) return
  setLoading(true)

  try{
    const res = await fetch("https://niwas-backend.onrender.com/layout",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(formData)
    })

    const data = await res.json()
    setLayoutResult(data)

  }catch(err){
    console.log(err)
    alert("Backend not running")
  }

  setLoading(false)
}


  return (
    <main className="min-h-screen bg-white">
      <Navbar/>

      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* ===== HEADER */}
        <h1 className="text-4xl font-bold mb-2">
          🏗 AI Layout Planner
        </h1>
        <p className="text-gray-600 mb-8">
          Generate intelligent house layout using AI civil planning
        </p>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* ===== INPUT */}
          <div>
            <Card className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">House Inputs</h3>

              <Input name="plotLength" placeholder="Plot length (ft)" value={formData.plotLength} onChange={handleInputChange}/>
              <Input name="plotBreadth" placeholder="Plot breadth (ft)" value={formData.plotBreadth} onChange={handleInputChange}/>

              <select name="floors" value={formData.floors} onChange={handleInputChange} className="w-full border p-2 rounded">
                <option>G</option>
                <option>G+1</option>
                <option>G+2</option>
              </select>

              <Input name="bedrooms" placeholder="Bedrooms" value={formData.bedrooms} onChange={handleInputChange}/>
              <Input name="bathrooms" placeholder="Bathrooms" value={formData.bathrooms} onChange={handleInputChange}/>
              <Input name="parking" placeholder="Parking" value={formData.parking} onChange={handleInputChange}/>

              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleInputChange}
                placeholder="Garden, vastu, balcony..."
                className="border rounded p-2 h-24"
              />

              <Button
                onClick={handleGenerateLayout}
                className="w-full bg-black text-white py-5 text-lg"
              >
                {loading ? "AI generating layout..." : "Generate AI Layout"}
              </Button>
            </Card>
          </div>

          {/* ===== RESULT */}
          <div className="lg:col-span-2">

            {!layoutResult && (
              <Card className="p-16 text-center">
                <p className="text-gray-500">
                  Enter plot details to generate AI layout plan
                </p>
              </Card>
            )}

            {layoutResult && (
              <div className="space-y-6">

                {/* ===== AI INSIGHT BOX */}
                <Card className="p-6 bg-black text-white">
                  <h3 className="font-bold text-lg mb-2">🧠 AI Planning Insight</h3>
                  <p className="text-sm text-gray-300">
                    Optimized layout generated for {layoutResult.plotArea} sqft plot.
                    Suggested built-up: {layoutResult.builtup} sqft for best ventilation and cost efficiency.
                  </p>
                </Card>

                {/* ===== FAKE PLAN */}
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Generated Layout Preview</h3>

                  <div className="bg-gray-100 h-80 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">
                      🏠 AI Generated Floor Plan Preview
                      <br/>
                      (Demo visualization for hackathon)
                    </p>
                  </div>
                </Card>

                {/* ===== ROOM AREAS */}
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Room Area Suggestion</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded">
                      Living Room: <b>{layoutResult.living} sqft</b>
                    </div>

                    <div className="p-4 bg-green-50 rounded">
                      Kitchen: <b>{layoutResult.kitchen} sqft</b>
                    </div>

                    <div className="p-4 bg-pink-50 rounded">
                      Master Bed: <b>{layoutResult.master} sqft</b>
                    </div>

                    <div className="p-4 bg-yellow-50 rounded">
                      Parking: <b>{layoutResult.parking} vehicle</b>
                    </div>
                  </div>
                </Card>

                {/* ===== TIPS */}
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">AI Vastu & Planning Tips</h3>
                  <ul className="space-y-2">
                    {layoutResult.aiInsights.map((tip:string,i:number)=>(
                      <li key={i}>✓ {tip}</li>
                    ))}
                  </ul>
                </Card>

              </div>
            )}

          </div>

        </div>
      </div>
    </main>
  )
}
