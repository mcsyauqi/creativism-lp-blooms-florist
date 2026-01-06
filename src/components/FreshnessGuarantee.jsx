import { Sun, CheckCircle, Snowflake, Shield, Clock } from 'lucide-react'

const FreshnessGuarantee = () => {
  const guarantees = [
    {
      icon: Sun,
      title: 'Fresh Daily',
      description: 'Bunga kami datang fresh setiap pagi dari supplier terpilih. Tidak ada bunga kemarin di arrangement hari ini.',
    },
    {
      icon: CheckCircle,
      title: 'Quality Check',
      description: 'Setiap stem di-inspect sebelum arrangement. Yang tidak memenuhi standar, tidak masuk.',
    },
    {
      icon: Snowflake,
      title: 'Cold Chain',
      description: 'Storage dan delivery dalam kondisi suhu terkontrol untuk menjaga kesegaran.',
    },
    {
      icon: Shield,
      title: 'Satisfaction Guarantee',
      description: 'Tidak puas dengan kondisi bunga saat tiba? Full refund atau replacement, no questions asked.',
    },
  ]

  return (
    <section id="guarantee" className="section-padding bg-gradient-to-b from-rose-50 to-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-deep/10 rounded-full mb-4">
            <Shield className="w-5 h-5 text-teal-deep" />
            <span className="text-sm font-medium text-teal-deep">Our Promise</span>
          </div>
          <h2 className="section-title">Our Freshness Promise</h2>
          <p className="section-subtitle">
            Bunga segar atau uang kembali
          </p>
        </div>

        {/* Guarantees Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {guarantees.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-lg text-center card-hover"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-rose-100 to-rose-200 rounded-full flex items-center justify-center mb-4">
                <item.icon className="w-8 h-8 text-rose-deep" />
              </div>

              {/* Title */}
              <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vase Life Promise */}
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-10 h-10 text-gold" />
            </div>
            <div>
              <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-2">
                Vase Life Promise
              </h3>
              <p className="text-gray-600 mb-4">
                Dengan care yang tepat, bunga kami bertahan minimal <strong className="text-rose-deep">5-7 hari</strong>.
                Care instructions included di setiap pengiriman.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <span className="px-3 py-1 bg-rose-50 text-rose-deep rounded-full">Fresh stems</span>
                <span className="px-3 py-1 bg-rose-50 text-rose-deep rounded-full">Flower food included</span>
                <span className="px-3 py-1 bg-rose-50 text-rose-deep rounded-full">Care guide</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-4">Trusted by thousands of happy customers</p>
          <div className="flex justify-center items-center gap-8">
            <div className="text-center">
              <p className="font-playfair text-3xl font-bold text-rose-deep">50,000+</p>
              <p className="text-sm text-gray-600">Bouquets Delivered</p>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div className="text-center">
              <p className="font-playfair text-3xl font-bold text-rose-deep">4.9/5</p>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div className="text-center">
              <p className="font-playfair text-3xl font-bold text-rose-deep">98%</p>
              <p className="text-sm text-gray-600">On-time Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FreshnessGuarantee
