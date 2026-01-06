import { Plus, Candy, FileText, Heart, Cake, PartyPopper, Wine } from 'lucide-react'

const AddOns = () => {
  const addOns = [
    {
      id: 'chocolates',
      title: 'Chocolates',
      icon: Candy,
      image: '🍫',
      options: 'Godiva, Royce, Artisan local',
      price: 'Mulai Rp 150.000',
      color: 'from-amber-100 to-orange-100',
    },
    {
      id: 'cards',
      title: 'Greeting Cards',
      icon: FileText,
      image: '💌',
      options: 'Handwritten message included free, premium cards available',
      price: 'Free - Rp 50.000',
      color: 'from-pink-100 to-rose-100',
    },
    {
      id: 'toys',
      title: 'Stuffed Toys',
      icon: Heart,
      image: '🧸',
      options: 'Teddy bears, character plushies',
      price: 'Mulai Rp 100.000',
      color: 'from-rose-100 to-pink-100',
    },
    {
      id: 'cakes',
      title: 'Cakes',
      icon: Cake,
      image: '🎂',
      partner: 'Collab dengan bakery premium',
      price: 'Mulai Rp 250.000',
      color: 'from-yellow-100 to-amber-100',
    },
    {
      id: 'balloons',
      title: 'Balloons',
      icon: PartyPopper,
      image: '🎈',
      options: 'Happy Birthday, Congrats, I Love You',
      price: 'Rp 75.000 - 150.000',
      color: 'from-purple-100 to-pink-100',
    },
    {
      id: 'wine',
      title: 'Wine/Champagne',
      icon: Wine,
      image: '🍾',
      options: 'Wine, champagne, non-alcoholic sparkling',
      price: 'Mulai Rp 350.000',
      note: 'Verifikasi umur required',
      color: 'from-red-100 to-rose-100',
    },
  ]

  return (
    <section id="addons" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Make It Extra Special</h2>
          <p className="section-subtitle">
            Lengkapi bunga Anda dengan gift tambahan
          </p>
        </div>

        {/* Add-ons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {addOns.map((addon) => (
            <div
              key={addon.id}
              className={`group bg-gradient-to-br ${addon.color} rounded-2xl p-6 card-hover`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="text-5xl">
                  {addon.image}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-2">
                    {addon.title}
                  </h3>

                  {addon.options && (
                    <p className="text-sm text-gray-600 mb-2">
                      {addon.options}
                    </p>
                  )}

                  {addon.partner && (
                    <p className="text-sm text-gray-600 mb-2">
                      {addon.partner}
                    </p>
                  )}

                  {addon.note && (
                    <p className="text-xs text-gray-500 italic mb-2">
                      *{addon.note}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/50">
                    <span className="font-semibold text-rose-deep">
                      {addon.price}
                    </span>
                    <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-rose-deep hover:text-white transition-colors group-hover:scale-110">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Add-ons akan dikirim bersamaan dengan bunga. Free message card untuk setiap order!
        </p>
      </div>
    </section>
  )
}

export default AddOns
