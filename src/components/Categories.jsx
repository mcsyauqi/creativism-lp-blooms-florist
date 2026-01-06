import { ArrowRight, Gift, Heart, PartyPopper, HeartHandshake, Smile, Sparkles } from 'lucide-react'

const Categories = () => {
  const categories = [
    {
      id: 'birthday',
      title: 'Birthday',
      icon: Gift,
      description: 'Rayakan hari spesial dengan bunga yang seceria personality mereka',
      startingPrice: 'Rp 350.000',
      image: '🎂',
      color: 'from-pink-100 to-rose-100',
    },
    {
      id: 'romantic',
      title: 'Romantic / Anniversary',
      icon: Heart,
      description: 'Ungkapkan cinta Anda dengan bunga yang berbicara dari hati',
      startingPrice: 'Rp 450.000',
      popular: 'Red roses, mixed romantic bouquets',
      image: '❤️',
      color: 'from-red-100 to-rose-100',
    },
    {
      id: 'congratulations',
      title: 'Congratulations',
      icon: PartyPopper,
      description: 'Untuk promosi, graduation, new baby, atau achievement apapun',
      startingPrice: 'Rp 400.000',
      image: '🎉',
      color: 'from-yellow-100 to-orange-100',
    },
    {
      id: 'sympathy',
      title: 'Sympathy & Condolences',
      icon: HeartHandshake,
      description: 'Sampaikan belasungkawa dengan arrangement yang penuh kedamaian',
      startingPrice: 'Rp 500.000',
      style: 'Elegant whites dan soft pastels',
      image: '🕊️',
      color: 'from-gray-100 to-slate-100',
    },
    {
      id: 'getwell',
      title: 'Get Well Soon',
      icon: Smile,
      description: 'Kirim semangat dan doa kesembuhan',
      startingPrice: 'Rp 350.000',
      image: '💐',
      color: 'from-green-100 to-teal-100',
    },
    {
      id: 'justbecause',
      title: 'Just Because / Self-Love',
      icon: Sparkles,
      description: 'Tidak perlu occasion - treat yourself atau surprise someone special',
      startingPrice: 'Rp 250.000',
      image: '✨',
      color: 'from-purple-100 to-pink-100',
    },
  ]

  return (
    <section id="categories" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Shop by Occasion</h2>
          <p className="section-subtitle">
            Bunga yang tepat untuk setiap momen
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`group relative bg-gradient-to-br ${category.color} rounded-2xl p-6 card-hover overflow-hidden`}
            >
              {/* Decorative circle */}
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/30 rounded-full" />

              {/* Icon */}
              <div className="relative z-10 w-14 h-14 bg-white rounded-xl shadow-md flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <category.icon className="w-7 h-7 text-rose-deep" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {category.description}
                </p>

                {category.popular && (
                  <p className="text-xs text-gray-500 mb-2">
                    Popular: {category.popular}
                  </p>
                )}

                {category.style && (
                  <p className="text-xs text-gray-500 mb-2">
                    Style: {category.style}
                  </p>
                )}

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/50">
                  <div>
                    <p className="text-xs text-gray-500">Mulai dari</p>
                    <p className="font-semibold text-rose-deep">{category.startingPrice}</p>
                  </div>
                  <a
                    href={`#shop-${category.id}`}
                    className="flex items-center gap-1 text-sm font-medium text-rose-deep hover:text-rose-800 transition-colors group/btn"
                  >
                    Shop {category.title.split(' ')[0]}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
