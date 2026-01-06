import { Star, Quote, Heart, Gift, Flower2 } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: 'Kirim bunga untuk anniversary ke istri di kantor. Dia bilang all her colleagues jealous karena bunganya stunning! Service-nya juga super, update foto saat delivered.',
      name: 'Budi S.',
      occasion: 'Anniversary',
      icon: Heart,
      rating: 5,
      image: '💐',
    },
    {
      id: 2,
      quote: 'Sudah 6 bulan subscription weekly bloom. Rumah jadi lebih hidup, dan saya nggak perlu mikir - tinggal terima bunga fresh setiap Rabu.',
      name: 'Rina W.',
      occasion: 'Bloom Subscription',
      icon: Flower2,
      rating: 5,
      image: '🌸',
    },
    {
      id: 3,
      quote: 'Untuk condolence flowers, Bloomerie handle dengan sangat respectful. Arrangement-nya elegant dan mereka coordinate langsung dengan rumah duka. Very professional.',
      name: 'Amanda K.',
      occasion: 'Sympathy',
      icon: Gift,
      rating: 5,
      image: '🕊️',
    },
  ]

  const stats = [
    { value: '50,000+', label: 'bouquets delivered' },
    { value: '4.9/5', label: 'average rating' },
    { value: '98%', label: 'on-time delivery' },
  ]

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Happy Moments We've Created</h2>
          <p className="section-subtitle">
            Cerita kebahagiaan dari pelanggan kami
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-rose-light rounded-2xl p-8 relative card-hover"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 -left-2">
                <div className="w-10 h-10 bg-rose-deep rounded-full flex items-center justify-center shadow-lg">
                  <Quote className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Emoji */}
              <div className="text-5xl mb-4 text-center">
                {testimonial.image}
              </div>

              {/* Rating */}
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 italic text-center">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="text-center pt-4 border-t border-rose-200">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <testimonial.icon className="w-4 h-4 text-rose-deep" />
                  <span className="text-sm text-gray-500">{testimonial.occasion}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-rose-deep to-rose-600 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <div key={stat.label} className="relative">
                {index < stats.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/20" />
                )}
                <p className="font-playfair text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </p>
                <p className="text-rose-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Google Reviews Link */}
        <div className="text-center mt-8">
          <a
            href="#reviews"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-rose-deep transition-colors"
          >
            <Star className="w-5 h-5" />
            <span>See all reviews on Google</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
