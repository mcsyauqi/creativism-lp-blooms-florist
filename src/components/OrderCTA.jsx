import { ArrowRight, MessageCircle, Shield, Flower2, Tag } from 'lucide-react'

const OrderCTA = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-rose-deep via-rose-600 to-rose-700 text-white botanical-pattern relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Flower icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/10 backdrop-blur rounded-full flex items-center justify-center">
              <Flower2 className="w-10 h-10 text-gold" />
            </div>
          </div>

          {/* Headline */}
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Siap Mengirim Kebahagiaan?
          </h2>

          {/* Subheadline */}
          <p className="text-xl text-rose-100 mb-8">
            Order sekarang untuk same-day delivery
          </p>

          {/* Promo */}
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-gray-900 rounded-full mb-8 font-medium">
            <Tag className="w-5 h-5" />
            <span>First order: Free delivery dengan kode <strong>FIRSTBLOOM</strong></span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <a
              href="#bestsellers"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-rose-deep font-semibold rounded-full hover:bg-rose-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/62812BLOOMERIE?text=Halo%20Bloomerie,%20saya%20ingin%20custom%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Custom Order via WhatsApp
            </a>
          </div>

          {/* Trust */}
          <div className="flex items-center justify-center gap-2 text-rose-100">
            <Shield className="w-5 h-5 text-gold" />
            <span>100% Satisfaction Guarantee | Fresh Flowers Always</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrderCTA
