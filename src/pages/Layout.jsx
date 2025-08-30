import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Hash, Home, Lightbulb, Menu, X, Instagram, Youtube } from 'lucide-react'
import { createPageUrl } from '../utils'

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navigationItems = [
    { title: 'Início', url: createPageUrl('Home'), icon: Home },
    { title: 'Gerador', url: createPageUrl('Generator'), icon: Hash },
    { title: 'Dicas', url: createPageUrl('Tips'), icon: Lightbulb }
  ]

  const isActive = (url) => {
    if (url === '/' && location.pathname === '/') return true
    if (url !== '/' && location.pathname === url) return true
    return false
  }

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  // SEO: Dynamic page titles and meta tags
  useEffect(() => {
    document.documentElement.lang = 'pt-BR'
    
    // Update page title and meta description based on current route
    const seoData = {
      '/': {
        title: 'HashtagBR - Gerador de Hashtags Grátis para Instagram e TikTok',
        description: 'Gerador de hashtags gratuito para Instagram, TikTok e redes sociais. Crie hashtags personalizadas em português e aumente seu alcance orgânico.',
        keywords: 'gerador hashtags, hashtags instagram, hashtags tiktok, hashtags brasil, marketing digital',
        canonical: 'https://hashtagbr.com'
      },
      '/Generator': {
        title: 'Gerador de Hashtags - Crie Hashtags Personalizadas | HashtagBR',
        description: 'Use nosso gerador inteligente para criar até 50 hashtags personalizadas para suas publicações no Instagram e TikTok. Grátis e fácil de usar.',
        keywords: 'gerador hashtags online, criar hashtags, hashtags personalizadas, instagram hashtags',
        canonical: 'https://hashtagbr.com/generator'
      },
      '/Tips': {
        title: 'Dicas de Hashtags - Melhores Práticas para Redes Sociais | HashtagBR',
        description: 'Aprenda as melhores práticas para usar hashtags no Instagram e TikTok. Dicas profissionais para aumentar seu engajamento e alcance.',
        keywords: 'dicas hashtags, como usar hashtags, hashtags instagram dicas, hashtags tiktok',
        canonical: 'https://hashtagbr.com/tips'
      }
    }

    const currentSeo = seoData[location.pathname] || seoData['/']
    
    // Update title
    document.title = currentSeo.title
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]')
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.name = 'description'
      document.head.appendChild(metaDescription)
    }
    metaDescription.content = currentSeo.description
    
    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]')
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta')
      metaKeywords.name = 'keywords'
      document.head.appendChild(metaKeywords)
    }
    metaKeywords.content = currentSeo.keywords
    
    // Update canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.rel = 'canonical'
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.href = currentSeo.canonical
    
    // Update Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (!ogTitle) {
      ogTitle = document.createElement('meta')
      ogTitle.setAttribute('property', 'og:title')
      document.head.appendChild(ogTitle)
    }
    ogTitle.setAttribute('content', currentSeo.title)
    
    let ogDescription = document.querySelector('meta[property="og:description"]')
    if (!ogDescription) {
      ogDescription = document.createElement('meta')
      ogDescription.setAttribute('property', 'og:description')
      document.head.appendChild(ogDescription)
    }
    ogDescription.setAttribute('content', currentSeo.description)
    
    let ogUrl = document.querySelector('meta[property="og:url"]')
    if (!ogUrl) {
      ogUrl = document.createElement('meta')
      ogUrl.setAttribute('property', 'og:url')
      document.head.appendChild(ogUrl)
    }
    ogUrl.setAttribute('content', currentSeo.canonical)
    
    // Update Twitter tags
    let twitterTitle = document.querySelector('meta[property="twitter:title"]')
    if (!twitterTitle) {
      twitterTitle = document.createElement('meta')
      twitterTitle.setAttribute('property', 'twitter:title')
      document.head.appendChild(twitterTitle)
    }
    twitterTitle.setAttribute('content', currentSeo.title)
    
    let twitterDescription = document.querySelector('meta[property="twitter:description"]')
    if (!twitterDescription) {
      twitterDescription = document.createElement('meta')
      twitterDescription.setAttribute('property', 'twitter:description')
      document.head.appendChild(twitterDescription)
    }
    twitterDescription.setAttribute('content', currentSeo.description)
    
    let twitterUrl = document.querySelector('meta[property="twitter:url"]')
    if (!twitterUrl) {
      twitterUrl = document.createElement('meta')
      twitterUrl.setAttribute('property', 'twitter:url')
      document.head.appendChild(twitterUrl)
    }
    twitterUrl.setAttribute('content', currentSeo.canonical)
    
    // Structured Data
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: currentSeo.title,
      description: currentSeo.description,
      url: currentSeo.canonical,
      applicationCategory: 'SocialNetworkingApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript. Requires HTML5.',
      softwareVersion: '1.0',
      author: {
        '@type': 'Organization',
        name: 'HashtagBR',
        url: 'https://hashtagbr.com'
      },
      publisher: {
        '@type': 'Organization',
        name: 'HashtagBR',
        url: 'https://hashtagbr.com'
      },
      inLanguage: 'pt-BR',
      audience: {
        '@type': 'Audience',
        audienceType: 'Social Media Users, Content Creators, Digital Marketers'
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock'
      },
      featureList: [
        'Geração automática de hashtags em português',
        'Hashtags categorizadas por nicho',
        'Suporte para Instagram e TikTok',
        'Interface responsiva e intuitiva'
      ]
    }
    
    // Update or create structured data script
    let structuredDataScript = document.querySelector('script[type="application/ld+json"]')
    if (!structuredDataScript) {
      structuredDataScript = document.createElement('script')
      structuredDataScript.type = 'application/ld+json'
      document.head.appendChild(structuredDataScript)
    }
    structuredDataScript.textContent = JSON.stringify(structuredData)
  }, [location])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <Hash className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900">HashtagBR</h1>
                <p className="text-xs text-gray-500">Gerador de Hashtags</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.title}
                    to={item.url}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      isActive(item.url)
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Social Links */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-500 transition-colors duration-200"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.title}
                    to={item.url}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      isActive(item.url)
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.title}</span>
                  </Link>
                )
              })}
              
              {/* Mobile Social Links */}
              <div className="flex items-center space-x-4 px-3 py-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-pink-500 transition-colors duration-200"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Hash className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">HashtagBR</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ferramenta gratuita para gerar hashtags em português para Instagram e TikTok. 
                Aumente o alcance das suas publicações.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Links Úteis</h4>
              <ul className="space-y-2">
                {navigationItems.map((item) => (
                  <li key={item.title}>
                    <Link
                      to={item.url}
                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Redes Sociais</h4>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-pink-500 transition-colors duration-200"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                >
                  <Youtube className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-500">
              © 2024 HashtagBR. Todos os direitos reservados. Feito com ❤️ para criadores brasileiros.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout