import React, { useState } from 'react'
import { Hash, Copy, Download, Sparkles, Instagram, Music, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import HashtagGenerator from '../utils/HashtagGenerator'
import { copyToClipboard, formatHashtags } from '../utils'

const Generator = () => {
  const [keyword, setKeyword] = useState('')
  const [hashtags, setHashtags] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedPlatforms, setSelectedPlatforms] = useState({
    instagram: true,
    tiktok: false
  })
  const [style, setStyle] = useState('comum')
  const [quantity, setQuantity] = useState(30)

  const generator = new HashtagGenerator()

  const handleGenerate = async () => {
    if (!keyword.trim()) {
      toast.error('Por favor, digite uma palavra-chave!')
      return
    }

    setIsGenerating(true)
    
    // Simulate API delay for better UX
    setTimeout(() => {
      const generatedHashtags = generator.generate({
        keyword: keyword.trim(),
        platforms: selectedPlatforms,
        style,
        quantity
      })
      
      setHashtags(generatedHashtags)
      setIsGenerating(false)
      
      if (generatedHashtags.length > 0) {
        toast.success(`${generatedHashtags.length} hashtags geradas com sucesso!`)
      } else {
        toast.error('Não foi possível gerar hashtags para esta palavra-chave.')
      }
    }, 1500)
  }

  const handleCopyAll = () => {
    const hashtagText = hashtags.join(' ')
    copyToClipboard(hashtagText)
    toast.success('Hashtags copiadas para a área de transferência!')
  }

  const handleDownload = () => {
    const hashtagText = hashtags.join('\n')
    const blob = new Blob([hashtagText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `hashtags-${keyword}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Hashtags baixadas com sucesso!')
  }

  const handlePlatformChange = (platform) => {
    setSelectedPlatforms(prev => ({
      ...prev,
      [platform]: !prev[platform]
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
            <Hash className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Gerador de <span className="gradient-text">Hashtags</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Crie hashtags personalizadas para suas redes sociais e aumente seu alcance
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Generator Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Sparkles className="w-6 h-6 mr-2 text-purple-600" />
                Configurações
              </h2>

              {/* Keyword Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Palavra-chave *
                </label>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Ex: comida, viagem, moda..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                />
              </div>

              {/* Platform Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Plataformas
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedPlatforms.instagram}
                      onChange={() => handlePlatformChange('instagram')}
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                    />
                    <Instagram className="w-5 h-5 ml-2 mr-2 text-pink-500" />
                    <span className="text-sm font-medium">Instagram</span>
                  </label>
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedPlatforms.tiktok}
                      onChange={() => handlePlatformChange('tiktok')}
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                    />
                    <Music className="w-5 h-5 ml-2 mr-2 text-black" />
                    <span className="text-sm font-medium">TikTok</span>
                  </label>
                </div>
              </div>

              {/* Style Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Estilo das Hashtags
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                >
                  <option value="comum">Comum (Mais populares)</option>
                  <option value="tendencia">Tendência (Virais)</option>
                  <option value="local">Local (Brasil)</option>
                </select>
              </div>

              {/* Quantity Selection */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quantidade: {quantity} hashtags
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>10</span>
                  <span>30</span>
                  <span>50</span>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !keyword.trim()}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 flex items-center justify-center"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Gerando...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2" />
                    Gerar Hashtags
                  </>
                )}
              </button>
            </div>

            {/* Results */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Hash className="w-6 h-6 mr-2 text-purple-600" />
                  Resultado
                </h2>
                {hashtags.length > 0 && (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleCopyAll}
                      className="flex items-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Copiar
                    </button>
                    <button
                      onClick={handleDownload}
                      className="flex items-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Baixar
                    </button>
                  </div>
                )}
              </div>

              {hashtags.length === 0 ? (
                <div className="text-center py-12">
                  <Hash className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    Digite uma palavra-chave e clique em "Gerar Hashtags" para começar
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 max-h-96 overflow-y-auto">
                    {hashtags.map((hashtag, index) => (
                      <span
                        key={index}
                        className="hashtag-chip inline-block px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 rounded-full text-sm font-medium cursor-pointer hover:from-purple-200 hover:to-pink-200 transition-all"
                        onClick={() => {
                          copyToClipboard(hashtag)
                          toast.success(`${hashtag} copiada!`)
                        }}
                      >
                        {hashtag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      <strong>{hashtags.length}</strong> hashtags geradas • Clique em uma hashtag para copiá-la
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">💡 Dicas para usar hashtags</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
              <div>
                <h4 className="font-semibold mb-2">Instagram:</h4>
                <ul className="space-y-1">
                  <li>• Use até 30 hashtags por post</li>
                  <li>• Misture hashtags populares e de nicho</li>
                  <li>• Coloque as hashtags no primeiro comentário</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">TikTok:</h4>
                <ul className="space-y-1">
                  <li>• Use 3-5 hashtags relevantes</li>
                  <li>• Inclua hashtags de tendência</li>
                  <li>• Adicione hashtags na descrição do vídeo</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Generator
