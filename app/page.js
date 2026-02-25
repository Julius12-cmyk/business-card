import DarkModeToggle from './DarkModeToggle'
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4 relative">
      
      <DarkModeToggle />
      
      {/* Card with Chart Pattern Background */}
      <div className="bg-white/95 dark:bg-gray-800/95 rounded-3xl shadow-2xl max-w-md w-full p-8 border-2 border-yellow-400/30 dark:border-gray-700 relative overflow-hidden">

        
        {/* Subtle Chart Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="w-full h-full">
            <path d="M0,100 Q50,50 100,100 T200,50 T300,100 T400,50" stroke="green" fill="none" strokeWidth="2"/>
          </svg>
        </div>
        
        <div className="relative">
          {/* Profile with Gold Accent */}
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg shadow-green-500/30">
              <span className="text-4xl text-white font-bold">JC</span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-1">Julius T Chege</h1>
            <p className="text-green-600 font-semibold mb-2 flex items-center justify-center gap-2">
              📊 TE FX Trader & Developer <span className="text-green-500">▲ +2.4%</span>
            </p>
            <p className="text-gray-600 text-sm max-w-xs mx-auto">
              Analyzing markets, executing trades, building solutions. 📈
            </p>
          </div>

          {/* Contact Cards with Trading Style */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center p-3 bg-green-50 rounded-xl border-l-4 border-green-500">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-green-600">📧</span>
              </div>
              <div>
                <p className="text-xs text-gray-500">EMAIL</p>
                <p className="text-gray-700 font-medium">juliuschege1100@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-yellow-600">📱</span>
              </div>
              <div>
                <p className="text-xs text-gray-500">PHONE</p>
                <p className="text-gray-700 font-medium">+254 714713695</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-blue-50 rounded-xl border-l-4 border-blue-500">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-blue-600">📍</span>
              </div>
              <div>
                <p className="text-xs text-gray-500">LOCATION</p>
                <p className="text-gray-700 font-medium">Thika, Kenya</p>
              </div>
            </div>
          </div>

{/* Featured Projects */}
<div className="mb-6">
  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
    <span className="w-1 h-4 bg-green-500 rounded-full mr-2"></span>
    Recent Projects
  </h3>
  <div className="grid grid-cols-2 gap-2">
    <div className="p-2 bg-green-50 rounded-lg border-l-2 border-green-500">
      <p className="text-xs font-medium text-gray-700">Trading Bot</p>
      <p className="text-xs text-gray-500">Python • MT5</p>
    </div>
    <div className="p-2 bg-yellow-50 rounded-lg border-l-2 border-yellow-500">
      <p className="text-xs font-medium text-gray-700">Portfolio</p>
      <p className="text-xs text-gray-500">Next.js • Tailwind</p>
    </div>
    <div className="p-2 bg-blue-50 rounded-lg border-l-2 border-blue-500">
      <p className="text-xs font-medium text-gray-700">FX Analyzer</p>
      <p className="text-xs text-gray-500">React • API</p>
    </div>
    <div className="p-2 bg-purple-50 rounded-lg border-l-2 border-purple-500">
      <p className="text-xs font-medium text-gray-700">Coming Soon</p>
      <p className="text-xs text-gray-500">Web3</p>
    </div>
  </div>
</div>

{/* Skills */}
<div className="mb-6">
  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
    <span className="w-1 h-4 bg-green-500 rounded-full mr-2"></span>
    Tools & Tech
  </h3>
  <div className="flex flex-wrap gap-2">
    {["Python", "JavaScript", "MT5", "React", "Node.js", "SQL", "TradingView", "Git"].map((skill) => (
      <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-green-100 hover:text-green-600 transition-colors">
        {skill}
      </span>
    ))}
  </div>
</div>

          {/* Social Links */}
          <div className="flex justify-center space-x-4 pt-4 border-t border-green-200">
            <a href="#" className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-white transition-all">
              <span className="text-xl">🐦</span>
            </a>
            <a href="#" className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-white transition-all">
              <span className="text-xl">💼</span>
            </a>
            <a href="https://instagram.com/oxxyy_drips" target="_blank" className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all">
              <span className="text-xl">📷</span>
            </a>
            <a href="#" className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all">
              <span className="text-xl">💻</span>
            </a>
          </div>

{/* WhatsApp Button */}
<a 
  href="https://wa.me/254714713695?text=Hi%20Julius%2C%20I%20saw%20your%20business%20card%20and%20I'm%20interested%20in%20booking%20a%20consultation"
  target="_blank"
  rel="noopener noreferrer"
  className="block w-full mt-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 shadow-lg shadow-green-500/25 text-center"
>
  📱 Book Consultation via WhatsApp
</a>

          {/* Live Market Ticker */}
          <div className="mt-4 text-center text-xs text-green-600 bg-green-50 py-2 rounded-full">
            EUR/USD: 1.0872 ▲ +0.14% | BTC: $63,421 ▲ +2.3%
          </div>
        </div>
      </div>
    </div>
  )
}