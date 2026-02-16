'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Download } from 'lucide-react'

interface ResultsDashboardProps {
  data: {
    plotLength: number
    plotBreadth: number
    floors: string
    city: string
    quality: string
    area: number
    totalCost: number
    costPerSqFt: number
    timeline: number
    materials: any[]
    boqData: any[]
  }
}

const COLORS = ['#2563eb','#f97316','#10b981','#8b5cf6','#ec4899','#14b8a6']

export default function ResultsDashboard({ data }: ResultsDashboardProps) {

  // ===== COST BREAKDOWN (REALISTIC ENGINEER %)
  const costDistribution = [
    { name: 'Foundation', value: Math.round(data.totalCost * 0.12) },
    { name: 'RCC Structure', value: Math.round(data.totalCost * 0.28) },
    { name: 'Brickwork & Plaster', value: Math.round(data.totalCost * 0.16) },
    { name: 'Finishing', value: Math.round(data.totalCost * 0.18) },
    { name: 'Electrical & Plumbing', value: Math.round(data.totalCost * 0.12) },
    { name: 'Labour & Other', value: Math.round(data.totalCost * 0.14) },
  ]

  // ===== MATERIAL CHART
  const materialChartData = data.materials.map((m:any) => ({
    name: m.name,
    cost: Math.round(m.cost/100000), // lakhs
  }))

  // ===== FORMAT COST SMARTLY
  const formatCost = (amount:number) => {
    if(amount >= 10000000){
      return `₹${(amount/10000000).toFixed(2)} Cr`
    }
    if(amount >= 100000){
      return `₹${(amount/100000).toFixed(2)} L`
    }
    return `₹${amount.toLocaleString('en-IN')}`
  }

  // ===== DOWNLOAD REPORT
  const downloadReport = () => {
    let text = `
BHARAT AI - CONSTRUCTION ESTIMATE
---------------------------------
Plot: ${data.plotLength} x ${data.plotBreadth} ft
Floors: ${data.floors}
City: ${data.city}
Quality: ${data.quality}

Builtup Area: ${data.area} sqft
Cost/Sqft: ₹${data.costPerSqFt}
Total Cost: ₹${data.totalCost.toLocaleString('en-IN')}

Timeline: ${data.timeline} months
`
    downloadFile(text,'estimate.txt')
  }

  const downloadFile = (content:string, filename:string)=>{
    const a = document.createElement('a')
    a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
    a.download = filename
    a.click()
  }

  return (
    <div className="space-y-8">

      {/* ===== TOP METRICS */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-6">
          <p className="text-sm text-gray-500">Total Cost</p>
          <p className="text-3xl font-bold text-black">{formatCost(data.totalCost)}</p>
        </Card>

        <Card className="p-6">
          <p className="text-sm text-gray-500">Cost/Sqft</p>
          <p className="text-3xl font-bold text-blue-600">₹{data.costPerSqFt}</p>
        </Card>

        <Card className="p-6">
          <p className="text-sm text-gray-500">Timeline</p>
          <p className="text-3xl font-bold">{data.timeline} mo</p>
        </Card>

        <Card className="p-6">
          <p className="text-sm text-gray-500">Builtup Area</p>
          <p className="text-3xl font-bold">{data.area.toLocaleString()} sqft</p>
        </Card>
      </div>

      {/* ===== TABS */}
      <Tabs defaultValue="cost">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="cost">Cost Split</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="boq">BOQ</TabsTrigger>
        </TabsList>

        {/* ===== COST PIE */}
        <TabsContent value="cost">
          <Card className="p-6">
            <div className="flex justify-between mb-4">
              <h3 className="font-semibold text-lg">Cost Distribution</h3>
              <Button onClick={downloadReport} className="bg-black text-white">
                <Download className="w-4 h-4 mr-2"/>Report
              </Button>
            </div>

            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={costDistribution}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label={({name,value})=>`${name}`}
                >
                  {costDistribution.map((_,i)=>(
                    <Cell key={i} fill={COLORS[i%COLORS.length]}/>
                  ))}
                </Pie>
                <Tooltip formatter={(v:any)=>formatCost(v)} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* ===== MATERIAL TAB */}
        <TabsContent value="materials">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Material Cost</h3>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={materialChartData}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="name"/>
                <YAxis label={{value:'Cost (Lakhs)', angle:-90, position:'insideLeft'}}/>
                <Tooltip formatter={(v:any)=>`₹${v}L`}/>
                <Bar dataKey="cost" fill="#2563eb"/>
              </BarChart>
            </ResponsiveContainer>

            {/* table */}
            <Table className="mt-6">
              <TableHeader>
                <TableRow>
                  <TableHead>Material</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.materials.map((m:any,i:number)=>(
                  <TableRow key={i}>
                    <TableCell>{m.name}</TableCell>
                    <TableCell>{m.quantity}</TableCell>
                    <TableCell>{m.unit}</TableCell>
                    <TableCell className="text-right">
                      ₹{m.cost.toLocaleString('en-IN')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* ===== BOQ */}
        <TabsContent value="boq">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">BOQ Details</h3>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {data.boqData.map((item:any,i:number)=>(
                  <TableRow key={i}>
                    <TableCell>{i+1}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell className="text-right">
                      ₹{item.cost.toLocaleString('en-IN')}
                    </TableCell>
                  </TableRow>
                ))}

                <TableRow className="font-bold bg-gray-50">
                  <TableCell colSpan={4}>TOTAL</TableCell>
                  <TableCell className="text-right text-blue-600">
                    ₹{data.totalCost.toLocaleString('en-IN')}
                  </TableCell>
                </TableRow>

              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
