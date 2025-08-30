import React from 'react'
import { Lightbulb, Target, TrendingUp, Users, Clock, Star, Instagram, Music, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const Tips = () => {
  const instagramTips = [
    {
      icon: <Target className="w-5 h-5" />,
      title: "Use até 30 hashtags",
      description: "O Instagram permite até 30 hashtags por post. Use todas para maximizar o alcance."
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Misture popularidade",
      description: "Combine hashtags muito populares (1M+) com hashtags de nicho (10K-100K)."
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Pesquise seu público",
      description: "Use hashtags que seu público-alvo realmente procura e segue."
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Poste no primeiro comentário",
      description: "Coloque as hashtags no primeiro comentário para manter a legenda limpa."
    }
  ]

  const tiktokTips = [
    {
      icon: <Star className="w-5 h-5" />,
      title: "3-5 hashtags relevantes",
      description: "No TikTok, menos é mais. Foque em hashtags altamente relevantes ao conteúdo."
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Use hashtags de tendência",
      description: "Inclua sempre hashtags que estão em alta no momento da publicação."
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Seja específico",
      description: "Hashtags específicas têm melhor performance que hashtags genéricas."
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Participe de challenges",
      description: "Use hashtags de desafios populares para aumentar a visibilidade."
    }
  ]

  const bestPractices = [
    {
      icon: <CheckCircle className="w-6 h-6 text-green-500" />,
      title: "Pesquise antes de usar",
      description: "Sempre verifique o que outras pessoas estão postando com a hashtag antes de usá-la.",
      type: "do"
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-green-500" />,
      title: "Crie hashtags próprias",
      description: "Desenvolva hashtags únicas para sua marca ou campanha específica.",
      type: "do"
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-green-500" />,
      title: "Monitore performance",
      description: "Acompanhe quais hashtags geram mais engajamento e alcance.",
      type: "do"
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-red-500" />,
      title: "Não use hashtags banidas",
      description: "Evite hashtags que foram shadowbanned ou removidas pelas plataformas.",
      type: "dont"
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-red-500" />,
      title: "Não exagere na quantidade",
      description: "Usar muitas hashtags irrelevantes pode prejudicar o alcance do seu conteúdo.",
      type: "dont"
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-red-500" />,
      title: "Não copie sempre as mesmas",
      description: "Variar as hashtags é importante para não ser marcado como spam.",
      type: "dont"
    }
  ]

  const categories = [
    {
      name: "Lifestyle",
      hashtags: ["#lifestyle", "#vida", "#cotidiano", "#inspiracao", "#motivacao"]
    },
    {
      name: "Comida",
      hashtags: ["#comida", "#gastronomia", "#receitas", "#culinaria", "#delicia"]
    },
    {
      name: "Viagem",
      hashtags: ["#viagem", "#travel", "#turismo", "#destino", "#aventura"]
    },
    {
      name: "Moda",
      hashtags: ["#moda", "#fashion", "#style", "#outfit", "#look"]
    },
    {
      name: "Fitness",
      hashtags: ["#fitness", "#treino", "#academia", "#saude", "#workout"]
    },
    {
      name: "Negócios",
      hashtags: ["#negocios", "#empreendedorismo", "#marketing", "#vendas", "#sucesso"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Dicas de <span className="gradient-text">Hashtags</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Aprenda as melhores práticas para usar hashtags e aumentar seu alcance nas redes sociais
          </p>
        </div>

        {/* Platform Specific Tips */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Instagram Tips */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                <Instagram className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Instagram</h2>
            </div>
            <div className="space-y-4">
              {instagramTips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="text-purple-600 mt-1">
                    {tip.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{tip.title}</h3>
                    <p className="text-gray-600 text-sm">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TikTok Tips */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
                <Music className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">TikTok</h2>
            </div>
            <div className="space-y-4">
              {tiktokTips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="text-purple-600 mt-1">
                    {tip.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{tip.title}</h3>
                    <p className="text-gray-600 text-sm">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Melhores Práticas
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Do's */}
            <div>
              <h3 className="text-xl font-bold text-green-600 mb-4 flex items-center">
                <CheckCircle className="w-6 h-6 mr-2" />
                O que FAZER
              </h3>
              <div className="space-y-4">
                {bestPractices.filter(practice => practice.type === 'do').map((practice, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
                    {practice.icon}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{practice.title}</h4>
                      <p className="text-gray-600 text-sm">{practice.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Don'ts */}
            <div>
              <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center">
                <AlertCircle className="w-6 h-6 mr-2" />
                O que NÃO fazer
              </h3>
              <div className="space-y-4">
                {bestPractices.filter(practice => practice.type === 'dont').map((practice, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-red-50 rounded-lg border border-red-200">
                    {practice.icon}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{practice.title}</h4>
                      <p className="text-gray-600 text-sm">{practice.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Popular Categories */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Hashtags Populares por Categoria
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{category.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.hashtags.map((hashtag, hashIndex) => (
                    <span
                      key={hashIndex}
                      className="inline-block px-3 py-1 bg-white text-purple-700 rounded-full text-sm font-medium border border-purple-200 hover:bg-purple-100 cursor-pointer transition-colors"
                      onClick={() => {
                        navigator.clipboard.writeText(hashtag)
                        toast.success(`${hashtag} copiada!`)
                      }}
                    >
                      {hashtag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 text-sm mt-6">
            💡 Clique em qualquer hashtag para copiá-la
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Pronto para criar suas hashtags?</h2>
            <p className="text-purple-100 mb-6">
              Use nosso gerador para criar hashtags personalizadas para seu conteúdo
            </p>
            <a
              href="/Generator"
              className="inline-flex items-center px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Lightbulb className="w-5 h-5 mr-2" />
              Gerar Hashtags Agora
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tips