import { Clock, Scissors, Truck, Heart, MapPin, Calendar } from 'lucide-react'

const SameDayDelivery = () => {
  const steps = [
    {
      icon: Clock,
      time: 'Order sebelum 14:00',
      title: 'Pilih & Order',
      description: 'Pilih arrangement, masukkan alamat penerima',
    },
    {
      icon: Scissors,
      time: 'Kami prepare',
      title: 'Fresh Arrangement',
      description: 'Tim florist kami arrange fresh dari inventory hari itu',
    },
    {
      icon: Truck,
      time: 'On the way',
      title: 'Delivery',
      description: 'Diantar dengan care oleh driver kami dalam kondisi sempurna',
    },
    {
      icon: Heart,
      time: 'Delivered!',
      title: 'Happiness Delivered',
      description: 'Penerima happy, Anda puas',
    },
  ]

  const deliverySlots = [
    { time: 'Morning', hours: '09:00 - 12:00' },
    { time: 'Afternoon', hours: '12:00 - 17:00' },
    { time: 'Evening', hours: '17:00 - 20:00' },
  ]

  return (
    <section id="delivery" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Same Day Delivery</h2>
          <p className="section-subtitle">
            Order sebelum jam 2 siang, sampai hari ini
          </p>
        </div>

        {/* How it works */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-rose-100" />
              )}

              <div className="relative z-10 text-center">
                {/* Icon */}
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-rose-50 to-rose-100 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <step.icon className="w-10 h-10 text-rose-deep" />
                </div>

                {/* Time badge */}
                <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-semibold rounded-full mb-2">
                  {step.time}
                </span>

                {/* Title */}
                <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Coverage & Info */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Coverage Area */}
          <div className="bg-rose-light rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-rose-deep" />
              <h3 className="font-playfair text-xl font-semibold text-gray-900">Coverage Area</h3>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Jakarta</h4>
                <p className="text-sm text-gray-600">
                  Full coverage - Pusat, Selatan, Barat, Timur, Utara
                </p>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Bodetabek</h4>
                <p className="text-sm text-gray-600">
                  Tangerang, Tangerang Selatan, Depok, Bekasi (selected areas)
                </p>
              </div>
            </div>

            {/* Delivery Fee */}
            <div className="mt-6 pt-6 border-t border-rose-200">
              <h4 className="font-semibold text-gray-900 mb-3">Delivery Fee</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between text-gray-600">
                  <span>Jakarta</span>
                  <span className="font-medium">Rp 30.000 - 50.000</span>
                </li>
                <li className="flex justify-between text-gray-600">
                  <span>Bodetabek</span>
                  <span className="font-medium">Rp 50.000 - 75.000</span>
                </li>
                <li className="flex justify-between text-rose-deep font-medium">
                  <span>Order di atas Rp 750.000</span>
                  <span>FREE!</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Delivery Slots */}
          <div className="bg-teal-deep text-white rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-gold" />
              <h3 className="font-playfair text-xl font-semibold">Delivery Slots</h3>
            </div>

            <p className="text-teal-100 mb-6">
              Pilih waktu delivery yang paling convenient
            </p>

            <div className="space-y-4">
              {deliverySlots.map((slot) => (
                <div
                  key={slot.time}
                  className="flex items-center justify-between bg-white/10 backdrop-blur rounded-xl p-4 hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <div>
                    <h4 className="font-semibold">{slot.time}</h4>
                    <p className="text-sm text-teal-100">{slot.hours}</p>
                  </div>
                  <Clock className="w-5 h-5 text-gold" />
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-sm text-teal-100">
                <span className="text-gold font-medium">Pro tip:</span> Order sebelum jam 11 untuk guaranteed morning delivery!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SameDayDelivery
