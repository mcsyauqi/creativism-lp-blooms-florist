import { Building, Gift, Calendar, Heart, ArrowRight, Phone, Users, Sparkles } from 'lucide-react'

const Corporate = () => {
  const services = [
    {
      id: 'office',
      icon: Building,
      title: 'Office Flowers',
      description: 'Weekly atau monthly flower arrangement untuk lobby, meeting rooms, reception',
      setup: 'Consultation + regular delivery schedule',
      starting: 'Rp 1.500.000/bulan',
      color: 'from-teal-50 to-teal-100',
    },
    {
      id: 'gifting',
      icon: Gift,
      title: 'Corporate Gifting',
      description: 'Bulk orders untuk client gifts, employee appreciation, hampers',
      benefit: 'Volume discount, custom cards, scheduled delivery',
      minimum: '10 arrangements',
      color: 'from-rose-50 to-rose-100',
    },
    {
      id: 'events',
      icon: Calendar,
      title: 'Event Flowers',
      description: 'Centerpieces, stage decoration, photo booth backdrop',
      events: 'Corporate events, product launches, gala dinners',
      quote: 'Custom based on scope',
      color: 'from-purple-50 to-purple-100',
    },
    {
      id: 'wedding',
      icon: Heart,
      title: 'Wedding Flowers',
      description: 'Full wedding floristry - bridal bouquet sampai venue decoration',
      package: 'Starting Rp 15.000.000',
      note: 'Dedicated wedding specialist',
      color: 'from-pink-50 to-pink-100',
    },
  ]

  const stats = [
    { value: '200+', label: 'Corporate Clients' },
    { value: '500+', label: 'Events Decorated' },
    { value: '50+', label: 'Weddings/Year' },
  ]

  return (
    <section id="corporate" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-deep/10 rounded-full mb-4">
            <Building className="w-5 h-5 text-teal-deep" />
            <span className="text-sm font-medium text-teal-deep">Business Solutions</span>
          </div>
          <h2 className="section-title">For Business</h2>
          <p className="section-subtitle">
            Flower solutions untuk corporate dan events
          </p>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-12 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-playfair text-4xl font-bold text-rose-deep">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {services.map((service) => (
            <div
              key={service.id}
              className={`bg-gradient-to-br ${service.color} rounded-2xl p-8 card-hover`}
            >
              <div className="flex gap-4">
                {/* Icon */}
                <div className="w-14 h-14 bg-white rounded-xl shadow-md flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-7 h-7 text-rose-deep" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    {service.setup && (
                      <p className="text-gray-500">
                        <span className="font-medium text-gray-700">Setup:</span> {service.setup}
                      </p>
                    )}
                    {service.benefit && (
                      <p className="text-gray-500">
                        <span className="font-medium text-gray-700">Benefits:</span> {service.benefit}
                      </p>
                    )}
                    {service.events && (
                      <p className="text-gray-500">
                        <span className="font-medium text-gray-700">Events:</span> {service.events}
                      </p>
                    )}
                    {service.minimum && (
                      <p className="text-gray-500">
                        <span className="font-medium text-gray-700">Minimum:</span> {service.minimum}
                      </p>
                    )}
                    {service.note && (
                      <p className="text-rose-deep text-xs italic">
                        ✨ {service.note}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/50">
                    <p className="font-semibold text-rose-deep">
                      {service.starting || service.package || service.quote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-teal-deep rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-playfair text-2xl md:text-3xl font-semibold mb-4">
                Let's Discuss Your Business Needs
              </h3>
              <p className="text-teal-100 mb-6">
                Tim corporate kami siap membantu dengan konsultasi gratis untuk memahami
                kebutuhan bisnis Anda dan memberikan proposal yang sesuai.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/62812BLOOMERIE?text=Halo%20Bloomerie,%20saya%20ingin%20konsultasi%20untuk%20corporate%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-teal-deep font-semibold rounded-full hover:bg-rose-50 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Contact Corporate Team
                </a>
                <a
                  href="mailto:corporate@bloomerie.id"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
                >
                  Email Us
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                <Users className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="text-sm">Dedicated Account Manager</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                <Calendar className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="text-sm">Flexible Scheduling</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                <Gift className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="text-sm">Custom Branding</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                <Sparkles className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="text-sm">Priority Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Corporate
