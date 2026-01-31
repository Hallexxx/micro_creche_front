import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Eraser, Download, Upload, Type} from 'lucide-react'

interface SignaturePadProps {
  onSignatureChange: (signatureData: string) => void
}

export default function SignaturePad({ onSignatureChange }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [method, setMethod] = useState<'draw' | 'type' | 'upload'>('draw')
  const [typedName, setTypedName] = useState('')
  const [font, setFont] = useState<'cursive' | 'script'>('cursive')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Configurer le canvas
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    ctx.strokeStyle = '#0B1220'
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    setIsDrawing(true)
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    if (!isDrawing) return
    setIsDrawing(false)

    const canvas = canvasRef.current
    if (canvas) {
      onSignatureChange(canvas.toDataURL())
    }
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    onSignatureChange('')
  }

  const generateTypedSignature = () => {
    if (!typedName.trim()) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#0B1220'
    ctx.font = font === 'cursive' 
      ? '48px cursive' 
      : '48px "Dancing Script", cursive'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(typedName, canvas.width / 2, canvas.height / 2)

    onSignatureChange(canvas.toDataURL())
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        // Centrer et redimensionner l'image
        const scale = Math.min(
          canvas.width / img.width,
          canvas.height / img.height
        ) * 0.8
        const x = (canvas.width - img.width * scale) / 2
        const y = (canvas.height - img.height * scale) / 2
        
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
        onSignatureChange(canvas.toDataURL())
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-4">
      {/* Method Selector */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMethod('draw')}
          className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
            method === 'draw'
              ? 'border-[#1E63FF] bg-blue-50 text-[#1E63FF]'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Eraser className="w-4 h-4" />
          <span className="text-sm font-medium">Dessiner</span>
        </button>

        <button
          type="button"
          onClick={() => setMethod('type')}
          className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
            method === 'type'
              ? 'border-[#1E63FF] bg-blue-50 text-[#1E63FF]'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Type className="w-4 h-4" />
          <span className="text-sm font-medium">Taper</span>
        </button>

        <button
          type="button"
          onClick={() => setMethod('upload')}
          className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
            method === 'upload'
              ? 'border-[#1E63FF] bg-blue-50 text-[#1E63FF]'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span className="text-sm font-medium">Importer</span>
        </button>
      </div>

      {/* Type Method */}
      {method === 'type' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <input
            type="text"
            value={typedName}
            onChange={(e) => setTypedName(e.target.value)}
            onKeyUp={generateTypedSignature}
            placeholder="Tapez votre nom complet"
            className="input-field"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setFont('cursive')
                generateTypedSignature()
              }}
              className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${
                font === 'cursive'
                  ? 'border-[#1E63FF] bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              style={{ fontFamily: 'cursive', fontSize: '18px' }}
            >
              Style 1
            </button>
            <button
              type="button"
              onClick={() => {
                setFont('script')
                generateTypedSignature()
              }}
              className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${
                font === 'script'
                  ? 'border-[#1E63FF] bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              style={{ fontFamily: '"Dancing Script", cursive', fontSize: '18px' }}
            >
              Style 2
            </button>
          </div>
        </motion.div>
      )}

      {/* Upload Method */}
      {method === 'upload' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <label className="block">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-[#1E63FF] transition-colors">
              <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-600">
                Cliquez pour importer une image de signature
              </p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 5MB</p>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </motion.div>
      )}

      {/* Canvas */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          onMouseDown={method === 'draw' ? startDrawing : undefined}
          onMouseMove={method === 'draw' ? draw : undefined}
          onMouseUp={method === 'draw' ? stopDrawing : undefined}
          onMouseLeave={method === 'draw' ? stopDrawing : undefined}
          className="w-full h-48 border-2 border-gray-300 rounded-xl bg-white cursor-crosshair"
        />
        
        {method === 'draw' && (
          <button
            type="button"
            onClick={clearCanvas}
            className="absolute top-2 right-2 p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          >
            <Eraser className="w-4 h-4 text-gray-600" />
          </button>
        )}
      </div>

      <p className="text-xs text-gray-500 text-center">
        {method === 'draw' && 'Dessinez votre signature dans la zone ci-dessus'}
        {method === 'type' && 'Votre nom sera converti en signature stylisée'}
        {method === 'upload' && 'Importez une image de votre signature'}
      </p>
    </div>
  )
}
