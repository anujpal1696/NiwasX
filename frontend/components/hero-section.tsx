export default function HeroSection() {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50 py-24 text-center">
      <div className="max-w-5xl mx-auto px-6">

        {/* 🔥 TAG */}
        <div className="inline-block mb-6 px-4 py-1 bg-blue-50 border border-blue-200 text-blue-700 text-sm rounded-full font-medium">
          🚀 AI for Construction & Home Building (Hackathon Demo)
        </div>

        {/* 🔥 HEADLINE */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-black mb-6 leading-tight">
          India’s First <span className="text-blue-600">AI Civil Engineer</span><br />
          For Home Construction
        </h1>

        {/* 🔥 SUB */}
        <p className="text-xl text-gray-700 mb-4">
          Get instant construction cost, materials, BOQ & detect contractor overpricing.
        </p>

        <p className="text-md text-gray-500 mb-10">
          Built for 70% homeowners who don’t understand construction but spend their life savings on it.
        </p>

        {/* 🔥 DEMO FEATURES */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 text-sm">

          <div className="px-4 py-2 bg-white border rounded-lg shadow-sm">
            🧠 AI Cost Estimation
          </div>

          <div className="px-4 py-2 bg-white border rounded-lg shadow-sm">
            📊 Smart BOQ Generator
          </div>

          <div className="px-4 py-2 bg-white border rounded-lg shadow-sm">
            🕵️ Contractor Cheating Detection
          </div>

          <div className="px-4 py-2 bg-white border rounded-lg shadow-sm">
            🏗 Layout & Planning AI
          </div>

        </div>

        {/* 🔥 BIG PROBLEM STATEMENT */}
        <div className="bg-black text-white p-6 rounded-xl max-w-3xl mx-auto shadow-lg">
          <p className="text-lg font-semibold mb-2">
            💰 Indians lose ₹3–8 lakh on average while building a house
          </p>
          <p className="text-sm text-gray-300">
            Due to fake BOQs, overpricing & lack of civil engineering knowledge.  
            NIWAS AI acts as your personal AI civil engineer.
          </p>
        </div>

      </div>
    </div>
  )
}
