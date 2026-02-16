'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'

interface EstimationCardProps {
  onEstimate: (data: any) => void
  loading: boolean
}

export default function EstimationCard({ onEstimate, loading }: EstimationCardProps) {

  const [formData, setFormData] = useState({
    plotLength: '',
    plotBreadth: '',
    floors: 'G',
    city: '',
    quality: 'Standard',
    budget: '',
  })

  const [area, setArea] = useState<number | null>(null)
  const [builtupArea, setBuiltupArea] = useState<number | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value }

      // auto calculate area
      if ((field === 'plotLength' || field === 'plotBreadth') && updated.plotLength && updated.plotBreadth) {
        const length = parseFloat(updated.plotLength)
        const breadth = parseFloat(updated.plotBreadth)

        if (!isNaN(length) && !isNaN(breadth)) {
          const plotArea = length * breadth
          setArea(Math.round(plotArea))

          // 🏗 realistic builtup = 80% of plot
          const built = plotArea * 0.8
          setBuiltupArea(Math.round(built))
        }
      }

      return updated
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.plotLength || !formData.plotBreadth || !formData.city) {
      alert('Please fill all required fields')
      return
    }

    onEstimate({
      ...formData,
      plotArea: area,
      builtupArea: builtupArea
    })
  }

  return (
    <div className="flex justify-center mb-12">
      <Card className="w-full max-w-2xl bg-gradient-to-br from-white via-gray-50 to-white border border-gray-200 p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-black mb-6 text-center">
          AI Construction Cost Estimator
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Plot Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Plot Length (ft)</label>
              <Input
                type="number"
                placeholder="e.g., 40"
                value={formData.plotLength}
                onChange={(e) => handleInputChange('plotLength', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Plot Breadth (ft)</label>
              <Input
                type="number"
                placeholder="e.g., 30"
                value={formData.plotBreadth}
                onChange={(e) => handleInputChange('plotBreadth', e.target.value)}
              />
            </div>
          </div>

          {/* Area display */}
          {area && (
            <div className="p-3 bg-blue-50 border rounded text-center">
              <p className="text-sm text-gray-600">Plot Area</p>
              <p className="text-2xl font-bold text-blue-600">{area.toLocaleString()} sq ft</p>

              {builtupArea && (
                <>
                  <p className="text-sm text-gray-500 mt-1">Expected Built-up (80%)</p>
                  <p className="text-lg font-bold text-black">{builtupArea.toLocaleString()} sq ft</p>
                </>
              )}
            </div>
          )}

          {/* Floors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Floors</label>
            <div className="grid grid-cols-4 gap-2">
              {['G', 'G+1', 'G+2', 'G+3'].map(floor => (
                <button
                  key={floor}
                  type="button"
                  onClick={() => handleInputChange('floors', floor)}
                  className={`py-2 px-3 rounded font-medium text-sm ${
                    formData.floors === floor
                      ? 'bg-black text-white'
                      : 'bg-gray-100'
                  }`}
                >
                  {floor}
                </button>
              ))}
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City / PIN</label>
            <Input
              type="text"
              placeholder="Delhi, Mumbai..."
              value={formData.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
            />
          </div>

          {/* Quality */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Construction Quality</label>
            <div className="grid grid-cols-4 gap-2">
              {['Basic', 'Standard', 'Premium', 'Luxury'].map(q => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleInputChange('quality', q)}
                  className={`py-2 px-3 rounded text-sm font-medium ${
                    formData.quality === q ? 'bg-black text-white' : 'bg-gray-100'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Budget (optional)</label>
            <Input
              type="number"
              placeholder="e.g., 2500000"
              value={formData.budget}
              onChange={(e) => handleInputChange('budget', e.target.value)}
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-6 text-lg rounded-lg"
          >
            {loading ? 'Calculating...' : 'Generate AI Estimate'}
          </Button>

        </form>
      </Card>
    </div>
  )
}
