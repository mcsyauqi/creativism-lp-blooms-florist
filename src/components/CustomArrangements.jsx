import { MessageCircle, Image, FileCheck, Sparkles, Flower2, Building, Calendar, Palette } from 'lucide-react'

const CustomArrangements = () => {
  const steps = [
    {
      icon: MessageCircle,
      step: '1',
      title: 'Chat dengan Tim',
      description: 'Hubungi tim kami via WhatsApp',
    },
    {
      icon: Image,
      step: '2',
      title: 'Share Inspiration',
      description: 'Share inspiration photos, color palette, occasion, dan budget',
    },
    {
      icon: FileCheck,
      step: '3',
      title: 'Review Proposal',
      description: 'Kami kirimkan proposal dan mock-up',
    },
    {
      icon: Sparkles,
      step: '4',
      title: 'Approve & Create',
      description: 'Approve dan kami kerjakan',
    },
  ]

  const customFor = [
    { icon: Flower2, text: 'Wedding decorations' },
    { icon: Building, text: 'Event centerpieces' },
    { icon: Building, text: 'Corporate gifts (bulk)' },
    { icon: Palette, text: 'Specific flower requests' },
    { icon: Calendar, text: 'Themed arrangements' },
  ]

  return (
    <section id="custom" className="section-padding bg-gradient-to-br from-rose-50 to-white botanical-pattern">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            {/* Header */}
            <h2 className="section-title text-left mb-4">Create Your Own</h2>
            <p className="text-lg text-gray-600 mb-6">
              Arrangement yang dibuat khusus sesuai keinginan Anda
            </p>

            <p className="text-gray-700 mb-8">
              Punya vision specific? Budget tertentu? Warna yang harus match dengan tema?
              Tim florist kami bisa create custom arrangement sesuai brief Anda.
            </p>

            {/* Custom For */}
            <div className="mb-8">
              <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-4">
                Custom untuk:
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {customFor.map((item) => (
                  <div key={item.text} className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-rose-100 rounded-lg flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-rose-deep" />
                    </div>
                    <span className="text-sm text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-8">
              <p className="text-gray-600 mb-1">Custom arrangements mulai dari</p>
              <p className="font-playfair text-3xl font-bold text-rose-deep">
                Rp 500.000
              </p>
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/62812BLOOMERIE?text=Halo%20Bloomerie,%20saya%20ingin%20custom%20arrangement"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="w-5 h-5" />
              Discuss Custom Order
            </a>
          </div>

          {/* Steps */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-8 text-center">
              How to Order Custom
            </h3>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={step.step} className="relative">
                  {/* Connector */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-7 top-16 h-6 w-0.5 bg-rose-100" />
                  )}

                  <div className="flex gap-4">
                    {/* Step number */}
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-rose-deep to-rose-600 rounded-xl flex items-center justify-center shadow-lg">
                        <step.icon className="w-7 h-7 text-white" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-gold text-white text-xs font-bold rounded-full flex items-center justify-center">
                        {step.step}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust note */}
            <div className="mt-8 pt-6 border-t text-center">
              <p className="text-sm text-gray-500">
                <span className="text-rose-deep font-medium">Response time:</span> Biasanya dalam 1-2 jam kerja
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CustomArrangements
