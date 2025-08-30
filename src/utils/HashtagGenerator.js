export default class HashtagGenerator {
  constructor() {
    // Base de hashtags em português brasileiro - curtas, fáceis de lembrar
    this.hashtagDatabase = {
      // Comida - hashtags populares + nicho
      comida: {
        populares: ['comida', 'receita', 'gostoso', 'delicia', 'sabor', 'cozinha', 'chef'],
        nicho: ['gastronomia', 'culinaria', 'foodie', 'homemade', 'caseiro', 'tempero', 'prato']
      },
      
      // Viagem - hashtags populares + nicho
      viagem: {
        populares: ['viagem', 'turismo', 'destino', 'aventura', 'trip', 'ferias', 'explore'],
        nicho: ['mochilao', 'roadtrip', 'wanderlust', 'nomade', 'roteiro', 'paisagem', 'cultura']
      },
      
      // Moda - hashtags populares + nicho
      moda: {
        populares: ['moda', 'style', 'outfit', 'look', 'estilo', 'roupas', 'fashion'],
        nicho: ['tendencia', 'styling', 'closet', 'vintage', 'casual', 'elegante', 'acessorio']
      },
      
      // Música - hashtags populares + nicho
      musica: {
        populares: ['musica', 'song', 'artista', 'show', 'festival', 'som', 'audio'],
        nicho: ['musician', 'banda', 'live', 'acustico', 'cover', 'indie', 'playlist']
      },
      
      // Educação - hashtags populares + nicho
      educacao: {
        populares: ['educacao', 'estudo', 'curso', 'aula', 'ensino', 'aprender', 'escola'],
        nicho: ['conhecimento', 'professor', 'student', 'dicas', 'tutorial', 'skill', 'growth']
      },
      
      // Esporte - hashtags populares + nicho
      esporte: {
        populares: ['esporte', 'fitness', 'treino', 'gym', 'saude', 'atleta', 'foco'],
        nicho: ['academia', 'workout', 'strong', 'cardio', 'musculacao', 'corrida', 'yoga']
      },
      
      // Negócios - hashtags populares + nicho
      negocios: {
        populares: ['negocios', 'trabalho', 'sucesso', 'dinheiro', 'vendas', 'empresa', 'foco'],
        nicho: ['empreendedor', 'startup', 'marketing', 'lucro', 'investir', 'lider', 'meta']
      },
      
      // Tecnologia - hashtags populares + nicho
      tecnologia: {
        populares: ['tech', 'digital', 'app', 'online', 'web', 'mobile', 'inovacao'],
        nicho: ['software', 'coding', 'dev', 'startup', 'ai', 'future', 'gadget']
      }
    }

    // Hashtags populares brasileiras - curtas e fáceis
    this.commonHashtags = [
      'brasil', 'bomdia', 'boanoite', 'amor', 'vida', 'feliz', 'sorriso',
      'familia', 'amigos', 'gratidao', 'paz', 'fe', 'foco', 'meta',
      'sonho', 'conquista', 'vitoria', 'alegria', 'energia', 'positividade'
    ]

    // Hashtags em tendência - mix popular/nicho
    this.trendingHashtags = [
      'viral', 'trend', 'fyp', 'reels', 'stories', 'explore', 'challenge',
      'tiktok', 'insta', 'post', 'pic', 'foto', 'selfie', 'mood',
      'vibe', 'style', 'look', 'outfit', 'dica', 'tutorial'
    ]

    // Hashtags locais brasileiras - estados e cidades
    this.localHashtags = [
      'sp', 'rj', 'mg', 'rs', 'pr', 'sc', 'ba', 'go', 'pe', 'ce',
      'sampa', 'rio', 'bh', 'poa', 'cwb', 'floripa', 'salvador', 'brasilia',
      'nordeste', 'sudeste', 'sul', 'norte', 'centroeste'
    ]

    // Blocked words (inappropriate content)
    this.blockedWords = [
      'hate', 'violence', 'inappropriate', 'spam'
    ]
  }

  normalizeKeyword(keyword) {
    return keyword.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
  }

  isBlocked(word) {
    return this.blockedWords.some(blocked => 
      word.toLowerCase().includes(blocked.toLowerCase())
    )
  }

  getCategoryHashtags(normalizedKeyword) {
    for (const [category, data] of Object.entries(this.hashtagDatabase)) {
      const allWords = [...data.populares, ...data.nicho]
      if (allWords.some(word => 
        normalizedKeyword.includes(word) || word.includes(normalizedKeyword)
      )) {
        // Mistura hashtags populares com nicho (70% populares, 30% nicho)
        const populares = this.shuffleArray([...data.populares]).slice(0, 5)
        const nicho = this.shuffleArray([...data.nicho]).slice(0, 2)
        return [...populares, ...nicho]
      }
    }
    return []
  }

  generateBaseHashtags(keyword, normalizedKeyword) {
    const baseHashtags = []
    
    // Adiciona a palavra-chave original
    baseHashtags.push(keyword)
    
    // Variações brasileiras curtas e fáceis
    baseHashtags.push(`${keyword}br`)
    baseHashtags.push(`${keyword}brasil`)
    
    return baseHashtags
  }

  generateTrendHashtags(normalizedKeyword) {
    return this.shuffleArray([...this.trendingHashtags]).slice(0, 8)
  }

  generatePlatformHashtags(platforms, normalizedKeyword) {
    const platformHashtags = []
    
    if (platforms.instagram) {
      platformHashtags.push(
        'instagram', 'insta', 'ig', 'instabrasil', 'instabr',
        'reels', 'igreels', 'instareels', 'stories', 'instastories'
      )
    }
    
    if (platforms.tiktok) {
      platformHashtags.push(
        'tiktok', 'tiktokbrasil', 'tiktokbr', 'fyp', 'foryou',
        'viral', 'viralvideo', 'trending', 'tiktokdance', 'tiktoker'
      )
    }
    
    return platformHashtags
  }

  generateLocalHashtags(normalizedKeyword) {
    return this.shuffleArray([...this.localHashtags]).slice(0, 5)
  }

  generate({ keyword, platforms, style, quantity }) {
    if (this.isBlocked(keyword)) {
      return []
    }

    const normalizedKeyword = this.normalizeKeyword(keyword)
    let hashtags = []

    // Hashtags base da palavra-chave
    hashtags.push(...this.generateBaseHashtags(keyword, normalizedKeyword))

    // Hashtags específicas da categoria
    hashtags.push(...this.getCategoryHashtags(normalizedKeyword))

    // Hashtags específicas da plataforma
    hashtags.push(...this.generatePlatformHashtags(platforms, normalizedKeyword))

    // Hashtags por estilo - mix de populares e nicho
    switch (style) {
      case 'comum':
        hashtags.push(...this.shuffleArray([...this.commonHashtags]).slice(0, 8))
        break
      case 'tendencia':
        hashtags.push(...this.generateTrendHashtags(normalizedKeyword))
        break
      case 'local':
        hashtags.push(...this.generateLocalHashtags(normalizedKeyword))
        break
    }

    // Adiciona hashtags populares para maior alcance
    hashtags.push(...this.shuffleArray([...this.commonHashtags]).slice(0, 3))

    // Remove duplicatas e filtra
    hashtags = [...new Set(hashtags)]
      .filter(tag => tag && tag.length > 1)
      .map(tag => tag.startsWith('#') ? tag : `#${tag}`)

    // Embaralha e limita à quantidade solicitada
    hashtags = this.shuffleArray(hashtags).slice(0, parseInt(quantity))

    return hashtags
  }

  shuffleArray(array) {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }
}