import { Star, ShoppingCart, ArrowRight, Heart } from 'lucide-react'

const BestSellers = () => {
  const products = [
    {
      id: 1,
      name: 'The Classic Romance',
      description: '24 premium red roses dengan baby\'s breath dan eucalyptus',
      price: 'Rp 850.000',
      badge: 'Best Seller',
      badgeColor: 'bg-rose-deep',
      rating: 4.9,
      reviews: 234,
      color: 'from-red-200 to-rose-200',
      flowers: ['🌹', '🌹', '🌹'],
    },
    {
      id: 2,
      name: 'Pastel Dreams',
      description: 'Mix of peonies, ranunculus, dan roses dalam palette soft pastel',
      price: 'Rp 650.000',
      badge: 'Staff Pick',
      badgeColor: 'bg-gold',
      rating: 4.8,
      reviews: 189,
      occasion: 'Birthday, Anniversary, Just Because',
      color: 'from-pink-100 to-purple-100',
      flowers: ['🌸', '🌷', '🌺'],
    },
    {
      id: 3,
      name: 'Sunshine Delight',
      description: 'Sunflowers, gerberas, dan chrysanthemums untuk mencerahkan hari',
      price: 'Rp 450.000',
      rating: 4.7,
      reviews: 156,
      occasion: 'Get Well, Congratulations',
      color: 'from-yellow-100 to-orange-100',
      flowers: ['🌻', '🌼', '💛'],
    },
    {
      id: 4,
      name: 'Elegant Whites',
      description: 'White roses, lilies, dan orchids untuk elegance sempurna',
      price: 'Rp 750.000',
      rating: 4.9,
      reviews: 178,
      occasion: 'Sympathy, Condolences, Elegant Gift',
      color: 'from-gray-100 to-slate-100',
      flowers: ['🤍', '🕊️', '✨'],
    },
    {
      id: 5,
      name: 'Garden Romance',
      description: 'Romantic garden style dengan roses, lisianthus, dan seasonal blooms',
      price: 'Rp 550.000',
      badge: 'New',
      badgeColor: 'bg-teal-deep',
      rating: 4.8,
      reviews: 92,
      color: 'from-green-100 to-pink-100',
      flowers: ['🌹', '🌿', '🌸'],
    },
    {
      id: 6,
      name: 'The Grand Gesture',
      description: '100 roses untuk statement yang tidak akan terlupakan',
      price: 'Rp 2.500.000',
      badge: 'Luxury',
      badgeColor: 'bg-gold',
      rating: 5.0,
      reviews: 45,
      color: 'from-rose-200 to-red-200',
      flowers: ['🌹', '💕', '👑'],
    },
  ]

  return (
    <section id="bestsellers" className="section-padding bg-rose-light">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Customer Favorites</h2>
          <p className="section-subtitle">
            Arrangements yang paling dicintai
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md card-hover"
            >
              {/* Image */}
              <div className={`relative aspect-square bg-gradient-to-br ${product.color} p-8`}>
                {/* Badge */}
                {product.badge && (
                  <div className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                    {product.badge}
                  </div>
                )}

                {/* Wishlist */}
                <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white hover:text-rose-deep transition-colors">
                  <Heart className="w-5 h-5" />
                </button>

                {/* Flower illustration */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-7xl flex gap-2">
                    {product.flowers.map((flower, idx) => (
                      <span key={idx} className="animate-pulse" style={{ animationDelay: `${idx * 200}ms` }}>
                        {flower}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Add */}
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-rose-deep text-white px-6 py-3 rounded-full font-medium opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all flex items-center gap-2 shadow-lg hover:bg-rose-800">
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-gold text-gold" />
                    <span className="text-sm font-medium text-gray-900">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>

                {/* Name */}
                <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Occasion */}
                {product.occasion && (
                  <p className="text-xs text-gray-500 mb-3">
                    Perfect for: {product.occasion}
                  </p>
                )}

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-3 border-t">
                  <span className="font-bold text-rose-deep text-lg">{product.price}</span>
                  <button className="text-sm font-medium text-gray-700 hover:text-rose-deep transition-colors flex items-center gap-1">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a href="#products" className="btn-primary">
            View All Products
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default BestSellers
