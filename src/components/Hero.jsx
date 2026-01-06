import { ArrowRight, Sparkles, Truck, Heart, Gift, PartyPopper, HeartHandshake, Flower2 } from 'lucide-react'

const Hero = () => {
  const categories = [
    { name: 'Birthday', icon: Gift },
    { name: 'Anniversary', icon: Heart },
    { name: 'Congratulations', icon: PartyPopper },
    { name: 'Sympathy', icon: HeartHandshake },
    { name: 'Just Because', icon: Flower2 },
  ]

  const trustElements = [
    { icon: Sparkles, text: 'Fresh Daily' },
    { icon: Truck, text: 'Same Day Delivery' },
    { icon: Heart, text: 'Handcrafted with Love' },
  ]

  return (
    <section className="relative pt-20 min-h-screen bg-gradient-hero overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md mb-6">
              <span className="w-2 h-2 bg-rose-deep rounded-full animate-pulse" />
              <span className="text-sm font-medium text-gray-700">
                Jakarta's Premier Online Florist | Same Day Delivery
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Ungkapkan Perasaan dengan{' '}
              <span className="text-rose-deep">Bunga Segar</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Bunga premium yang dipilih setiap pagi, di-arrange dengan artistic touch,
              dan diantar dengan care ke orang tersayang. Same-day delivery untuk Jakarta dan sekitarnya.
            </p>

            {/* Quick Categories */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
              {categories.map((cat) => (
                <a
                  key={cat.name}
                  href="#categories"
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm hover:shadow-md hover:bg-rose-50 transition-all text-sm font-medium text-gray-700"
                >
                  <cat.icon className="w-4 h-4 text-rose-deep" />
                  {cat.name}
                </a>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a href="#bestsellers" className="btn-primary">
                Shop Best Sellers
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#custom" className="btn-secondary">
                Custom Arrangement
              </a>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              {trustElements.map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <item.icon className="w-5 h-5 text-gold" />
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main bouquet image placeholder */}
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-rose-200 rounded-full" />
                <div className="absolute inset-4 bg-gradient-to-br from-rose-200 to-rose-300 rounded-full flex items-center justify-center">
                  {/* Flower illustration */}
                  <svg viewBox="0 0 200 200" className="w-3/4 h-3/4">
                    <defs>
                      <linearGradient id="petalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#BE185D" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                      <linearGradient id="petalGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F472B6" />
                        <stop offset="100%" stopColor="#FBCFE8" />
                      </linearGradient>
                      <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#164E63" />
                        <stop offset="100%" stopColor="#0D9488" />
                      </linearGradient>
                    </defs>

                    {/* Leaves */}
                    <ellipse cx="60" cy="150" rx="25" ry="40" fill="url(#leafGrad)" transform="rotate(-30 60 150)" opacity="0.8" />
                    <ellipse cx="140" cy="150" rx="25" ry="40" fill="url(#leafGrad)" transform="rotate(30 140 150)" opacity="0.8" />

                    {/* Main flower */}
                    <g transform="translate(100, 80)">
                      <ellipse cx="0" cy="-30" rx="20" ry="35" fill="url(#petalGrad)" />
                      <ellipse cx="0" cy="-30" rx="20" ry="35" fill="url(#petalGrad)" transform="rotate(72)" />
                      <ellipse cx="0" cy="-30" rx="20" ry="35" fill="url(#petalGrad)" transform="rotate(144)" />
                      <ellipse cx="0" cy="-30" rx="20" ry="35" fill="url(#petalGrad)" transform="rotate(216)" />
                      <ellipse cx="0" cy="-30" rx="20" ry="35" fill="url(#petalGrad)" transform="rotate(288)" />
                      <circle cx="0" cy="0" r="15" fill="#D4AF37" />
                    </g>

                    {/* Side flowers */}
                    <g transform="translate(55, 100) scale(0.6)">
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(72)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(144)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(216)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(288)" />
                      <circle cx="0" cy="0" r="10" fill="#D4AF37" />
                    </g>

                    <g transform="translate(145, 100) scale(0.6)">
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(72)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(144)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(216)" />
                      <ellipse cx="0" cy="-25" rx="15" ry="28" fill="url(#petalGrad2)" transform="rotate(288)" />
                      <circle cx="0" cy="0" r="10" fill="#D4AF37" />
                    </g>
                  </svg>
                </div>

                {/* Floating badges */}
                <div className="absolute top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg animate-bounce">
                  <span className="text-sm font-bold text-rose-deep">Best Seller</span>
                </div>

                <div className="absolute bottom-8 left-0 bg-white rounded-xl px-4 py-3 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                      <Truck className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Delivery</p>
                      <p className="text-sm font-semibold text-gray-800">Same Day</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
