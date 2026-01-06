import { Droplet, Scissors, Trash2, Sun, Thermometer, Sparkles, Download, ArrowRight } from 'lucide-react'

const FlowerCare = () => {
  const tips = [
    {
      icon: Droplet,
      title: 'Fresh Water',
      description: 'Ganti air setiap 2 hari. Gunakan air suhu ruangan.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Scissors,
      title: 'Trim Stems',
      description: 'Potong tangkai 1-2 cm setiap ganti air dengan potongan diagonal.',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Trash2,
      title: 'Remove Wilted',
      description: 'Buang daun atau bunga yang sudah layu agar tidak affect yang lain.',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: Sun,
      title: 'Avoid Direct Sun',
      description: 'Taruh di tempat terang tapi tidak kena sinar matahari langsung.',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Thermometer,
      title: 'Keep Cool',
      description: 'Jauhkan dari AC yang terlalu dingin atau tempat panas.',
      color: 'bg-teal-100 text-teal-600',
    },
    {
      icon: Sparkles,
      title: 'Flower Food',
      description: 'Gunakan flower food yang kami sertakan untuk nutrisi tambahan.',
      color: 'bg-purple-100 text-purple-600',
    },
  ]

  return (
    <section id="care" className="section-padding bg-rose-light">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Make Your Blooms Last</h2>
          <p className="section-subtitle">
            Tips merawat bunga agar tahan lebih lama
          </p>
        </div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tips.map((tip, index) => (
            <div
              key={tip.title}
              className="bg-white rounded-2xl p-6 shadow-md card-hover"
            >
              <div className="flex items-start gap-4">
                {/* Number */}
                <div className="w-8 h-8 bg-rose-deep text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 ${tip.color} rounded-lg flex items-center justify-center`}>
                      <tip.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-playfair text-lg font-semibold text-gray-900">
                      {tip.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 ml-13">
                    {tip.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Download CTA */}
        <div className="text-center">
          <a
            href="#care-guide"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-deep text-white rounded-full font-medium hover:bg-teal-800 transition-colors"
          >
            <Download className="w-5 h-5" />
            Download Complete Care Guide (PDF)
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Pro Tip */}
        <div className="mt-12 bg-white rounded-2xl p-8 max-w-2xl mx-auto shadow-lg">
          <div className="flex items-start gap-4">
            <div className="text-4xl">💡</div>
            <div>
              <h4 className="font-playfair text-lg font-semibold text-gray-900 mb-2">
                Pro Tip
              </h4>
              <p className="text-gray-600">
                Untuk hasil terbaik, letakkan bunga jauh dari buah-buahan.
                Buah mengeluarkan gas etilen yang bisa mempercepat layu bunga!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FlowerCare
