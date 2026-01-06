import { Check, Flower2, Calendar, Truck, Gift, ArrowRight } from 'lucide-react'

const Subscription = () => {
  const benefits = [
    'Curated seasonal blooms delivered regularly',
    'Save 20% vs one-time purchase',
    'Flexible - skip atau cancel anytime',
    'Free delivery',
  ]

  const plans = [
    {
      id: 'weekly',
      name: 'Weekly Bloom',
      frequency: 'Every week',
      description: 'Fresh bouquet dengan seasonal flowers',
      price: 'Rp 300.000',
      period: '/minggu',
      savings: 'save 20%',
      bestFor: 'Flower lovers, home decoration enthusiasts',
      popular: true,
    },
    {
      id: 'biweekly',
      name: 'Bi-Weekly',
      frequency: 'Every 2 weeks',
      description: 'Larger arrangement yang lebih tahan lama',
      price: 'Rp 450.000',
      period: '/2 minggu',
      bestFor: 'Regular touch of nature at home',
    },
    {
      id: 'monthly',
      name: 'Monthly',
      frequency: 'Once a month',
      description: 'Premium seasonal arrangement',
      price: 'Rp 500.000',
      period: '/bulan',
      bestFor: 'Monthly treat for yourself or someone special',
    },
  ]

  return (
    <section id="subscription" className="section-padding bg-rose-light">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full mb-4">
            <Flower2 className="w-5 h-5 text-gold" />
            <span className="text-sm font-medium text-gold">Subscription Service</span>
          </div>
          <h2 className="section-title">Bloom Subscription</h2>
          <p className="section-subtitle">
            Fresh flowers di rumah Anda, setiap minggu atau bulan
          </p>
        </div>

        {/* Benefits */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-center gap-2">
              <div className="w-6 h-6 bg-teal-deep rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
              <span className="text-gray-700">{benefit}</span>
            </div>
          ))}
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-8 shadow-lg ${
                plan.popular ? 'ring-2 ring-rose-deep scale-105 z-10' : ''
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-rose-deep text-white text-sm font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-1">
                  {plan.name}
                </h3>
                <span className="text-sm text-gray-500">{plan.frequency}</span>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-playfair text-3xl font-bold text-rose-deep">
                    {plan.price}
                  </span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                {plan.savings && (
                  <span className="inline-block mt-2 text-sm text-teal-deep font-medium bg-teal-50 px-3 py-1 rounded-full">
                    {plan.savings}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-center text-gray-600 mb-6">
                {plan.description}
              </p>

              {/* Best For */}
              <div className="text-center text-sm text-gray-500 mb-6 pt-4 border-t">
                <span className="font-medium text-gray-700">Best for:</span>
                <br />
                {plan.bestFor}
              </div>

              {/* CTA */}
              <button className={`w-full py-3 rounded-full font-semibold transition-colors ${
                plan.popular
                  ? 'bg-rose-deep text-white hover:bg-rose-800'
                  : 'bg-rose-100 text-rose-deep hover:bg-rose-200'
              }`}>
                Start Subscription
              </button>
            </div>
          ))}
        </div>

        {/* Gift Subscription */}
        <div className="bg-gradient-to-r from-teal-deep to-teal-700 rounded-2xl p-8 text-white text-center">
          <div className="flex justify-center mb-4">
            <Gift className="w-12 h-12 text-gold" />
          </div>
          <h3 className="font-playfair text-2xl font-semibold mb-3">
            Gift a Subscription
          </h3>
          <p className="text-teal-100 mb-6 max-w-xl mx-auto">
            Berikan subscription sebagai gift - pilih durasi 3, 6, atau 12 bulan.
            The perfect gift yang terus memberikan kebahagiaan!
          </p>
          <a href="#gift-subscription" className="btn-gold inline-flex">
            Gift Now
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Subscription
