import { useState } from 'react'
import { AlertTriangle } from 'lucide-react'

interface AgeVerificationProps {
  onVerify: () => void
}

export default function AgeVerification({ onVerify }: AgeVerificationProps) {
  const [visible, setVisible] = useState(true)

  const handleYes = () => {
    setVisible(false)
    onVerify()
  }

  const handleNo = () => {
    window.location.href = 'https://www.google.com'
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center animate-bounce-in">
        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={36} className="text-purple-600" />
        </div>

        <div className="text-3xl font-black text-gray-900 mb-2">
          <span className="text-purple-600">VAPE</span>HEAVEN
        </div>

        <h2 className="text-xl font-bold text-gray-800 mt-4 mb-2">Age Verification Required</h2>
        <p className="text-gray-500 mb-6">
          You must be 18 years or older to enter this website. 
          Are you of legal vaping age?
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleYes}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50"
          >
            ✓ I am 18 or older
          </button>
          <button
            onClick={handleNo}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-colors"
          >
            ✕ No, I am under 18
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-6">
          By entering this site, you agree to our Terms of Service and Privacy Policy.
          Products on this site are intended for adults only.
        </p>
      </div>
    </div>
  )
}
