import { useState, useEffect } from 'react'
import { ShoppingCart, Search } from 'lucide-react'

export default function Menu() {
  const [menuItems, setMenuItems] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    // Fetch menu from /api/menu
    fetchMenu()
  }, [])

  const fetchMenu = async () => {
    // api.get('/menu') .then(setMenuItems)
  }

  const addToCart = (item) => {
    // Dispatch to cart context or localStorage
    console.log('Added:', item)
  }

  const filteredItems = menuItems.filter(item => 
    (item.name.toLowerCase().includes(search.toLowerCase()) || search === '') &&
    (category === 'all' || item.category === category)
  )

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Today's Menu</h1>
        <button className="btn-primary flex items-center gap-2">
          <ShoppingCart size={20} />
          View Cart
        </button>
      </div>
      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-4 py-3 border rounded-xl">
          <option value="all">All Categories</option>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="snacks">Snacks</option>
          <option value="dinner">Dinner</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <div key={item._id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
            <img src={item.image || '/placeholder.jpg'} alt={item.name} className="w-full h-48 object-cover rounded-xl mb-4" />
            <h3 className="font-bold text-xl mb-2">{item.name}</h3>
            <p className="text-2xl font-bold text-green-600 mb-4">₹{item.price}</p>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {item.available ? 'Available' : 'Out of Stock'}
            </span>
            <button 
              onClick={() => addToCart(item)}
              disabled={!item.available}
              className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 disabled:bg-gray-400 transition-all font-medium"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

