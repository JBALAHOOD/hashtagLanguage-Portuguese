import React from 'react'
import { Link } from 'react-router-dom'
import { createPageUrl } from '../utils'
import { Hash, Instagram, Youtube, TrendingUp, Zap, Copy, Target, ArrowRight } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Hash,
      title: 'Geração Inteligente',
      description: 'Hashtags relevantes em português para Instagram e TikTok com base em palavras-chave'
    },
    {
      icon: Copy,
      title: 'Cópia Instantânea',
      description: 'Copie hashtags individuais ou em lote com apenas um clique'
    },
    {
      icon: Target,
      title: 'Segmentação Precisa',
      description: 'Escolha entre estilos: Comum, Tendência e Local para máximo engajamento'
    },
    {
      icon: TrendingUp,
      title: 'Otimização SEO',
      description: 'Hashtags otimizadas para aumentar o alcance e visibilidade das suas publicações'
    },
    {
      icon: Zap,
      title: 'Resultado Instantâneo',
      description: 'Geração rápida sem necessidade de cadastro ou APIs externas'
    },
    {
      icon: Instagram,
      title: 'Multi-Plataforma',
      description: 'Hashtags específicas para Instagram e TikTok com variações adequadas'
    }
  ]

  const categories = [
    'Comida', 'Viagem', 'Moda', 'Música', 'Educação', 'Esporte', 'Negócios', 'Tecnologia'
  ]

  const stats = [
    { number: '10K+', label: 'Hashtags Geradas' },
    { number: '500+', label: 'Usuários Ativos' },
    { number: '50+', label: 'Categorias' },
    { number: '100%', label: 'Gratuito' }
  ]

  return (
    <main className="min-h-screen" role="main">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-pattern opacity-40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="text-center fade-in" aria-labelledby="hero-title">
            <div className="mb-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-6">
                <Zap className="w-4 h-4 mr-2" />
                Ferramenta 100% Gratuita
              </span>
            </div>
            
            <h1 id="hero-title" className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Gere <span className="gradient-text">Hashtags</span><br />
              Para Suas Redes Sociais
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              Crie hashtags relevantes em português para Instagram e TikTok de forma instantânea. 
              Aumente o alcance e engajamento das suas publicações com nossa ferramenta inteligente.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to={createPageUrl('Generator')}>
                <button className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                  <Hash className="w-5 h-5 mr-2" />
                  Começar Agora
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link to={createPageUrl('Tips')}>
                <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:shadow-lg">
                  Ver Dicas
                </button>
              </Link>
            </div>

            {/* Popular Categories */}
            <div className="mb-16">
              <p className="text-gray-500 mb-6 text-lg">Categorias populares:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {categories.map((category) => (
                  <span
                    key={category}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer"
                  >
                    #{category.toLowerCase()}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Por que usar nosso gerador?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Desenvolvido especialmente para criadores de conteúdo brasileiros que querem 
              maximizar o alcance de suas publicações
            </p>
          </div>

          <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" aria-labelledby="features-title">
            <h3 id="features-title" className="sr-only">Principais Recursos</h3>
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-transparent hover:border-blue-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </section>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Como funciona?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Três passos simples para hashtags profissionais
            </p>
          </div>

          <section className="grid md:grid-cols-3 gap-8" aria-labelledby="how-it-works-steps">
            <h3 id="how-it-works-steps" className="sr-only">Passos para usar a ferramenta</h3>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Digite sua palavra-chave</h3>
              <p className="text-gray-600">Insira o tema ou palavra-chave relacionada ao seu conteúdo</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Escolha o estilo</h3>
              <p className="text-gray-600">Selecione entre hashtags comuns, tendências ou locais</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Copie e use</h3>
              <p className="text-gray-600">Copie as hashtags geradas e cole nas suas publicações</p>
            </div>
          </section>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-blue-600 to-indigo-700">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center" aria-labelledby="cta-title">
          <h2 id="cta-title" className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para aumentar seu engajamento?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl mx-auto">
            Comece a gerar hashtags profissionais agora mesmo, sem cadastro e totalmente gratuito. 
            Junte-se a milhares de criadores que já usam nossa ferramenta.
          </p>
          <Link to={createPageUrl('Generator')}>
            <button className="group bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center mx-auto">
              <Hash className="w-5 h-5 mr-2" />
              Gerar Hashtags Agora
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </section>
      </section>
    </main>
  )
}

export default Home