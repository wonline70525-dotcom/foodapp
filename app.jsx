const { useState, useEffect } = React;

// 5 Restaurants with 7 Dishes Each
const restaurants = [
  {
    id: 1, 
    name: "Karachi Biryani House", 
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500",
    dishes: [
      {id: 101, name: "Chicken Biryani", price: 350, category: "Desi Food", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"},
      {id: 102, name: "Beef Biryani", price: 400, category: "Desi Food", img: "https://images.unsplash.com/photo-1631511678639-f06b0a3f2819?w=400"},
      {id: 103, name: "Chicken Karahi", price: 800, category: "Desi Food", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"},
      {id: 104, name: "Zinger Burger", price: 280, category: "Fast Food", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"},
      {id: 105, name: "French Fries", price: 150, category: "Fast Food", img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=400"},
      {id: 106, name: "Coca Cola 500ml", price: 70, category: "Cold Drinks", img: "https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=400"},
      {id: 107, name: "Chocolate Ice Cream", price: 120, category: "Ice Cream", img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400"}
    ]
  },
  {
    id: 2, 
    name: "Lahore BBQ & Grill", 
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500",
    dishes: [
      {id: 201, name: "Chicken Tikka", price: 300, category: "Desi Food", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400"},
      {id: 202, name: "Seekh Kabab", price: 250, category: "Desi Food", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400"},
      {id: 203, name: "Beef Nihari", price: 450, category: "Desi Food", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400"},
      {id: 204, name: "Chicken Shawarma", price: 220, category: "Fast Food", img: "https://images.unsplash.com/photo-1601924588843-3b4788e38aa1?w=400"},
      {id: 205, name: "Chicken Wings", price: 400, category: "Fast Food", img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400"},
      {id: 206, name: "Sprite 500ml", price: 70, category: "Cold Drinks", img: "https://images.unsplash.com/photo-1543253681-1e8cd2a6f82a?w=400"},
      {id: 207, name: "Vanilla Ice Cream", price: 120, category: "Ice Cream", img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400"}
    ]
  },
  {
    id: 3, 
    name: "Pizza Point", 
    rating: 4.3,
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    dishes: [
      {id: 301, name: "Margherita Pizza", price: 800, category: "Fast Food", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400"},
      {id: 302, name: "Pepperoni Pizza", price: 950, category: "Fast Food", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400"},
      {id: 303, name: "Chicken Fajita Pizza", price: 1000, category: "Fast Food", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"},
      {id: 304, name: "Garlic Bread", price: 200, category: "Fast Food", img: "https://images.unsplash.com/photo-1619531033840-b464d7f4fda7?w=400"},
      {id: 305, name: "Chicken Alfredo Pasta", price: 600, category: "Fast Food", img: "https://images.unsplash.com/photo-1621990632942-8a202f46a263?w=400"},
      {id: 306, name: "Pepsi 500ml", price: 70, category: "Cold Drinks", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c9665?w=400"},
      {id: 307, name: "Strawberry Ice Cream", price: 120, category: "Ice Cream", img: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400"}
    ]
  },
  {
    id: 4, 
    name: "Sweet Corner", 
    rating: 4.6,
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500",
    dishes: [
      {id: 401, name: "Gulab Jamun", price: 200, category: "Desi Food", img: "https://images.unsplash.com/photo-1618923851871-d8415668cc18?w=400"},
      {id: 402, name: "Rasgulla", price: 180, category: "Desi Food", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400"},
      {id: 403, name: "Kheer", price: 150, category: "Desi Food", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"},
      {id: 404, name: "Chocolate Sundae", price: 250, category: "Ice Cream", img: "https://images.unsplash.com/photo-1576501137238-b0542c96a2cd?w=400"},
      {id: 405, name: "Mango Ice Cream", price: 120, category: "Ice Cream", img: "https://images.unsplash.com/photo-1570197788417-0e82344c3081?w=400"},
      {id: 406, name: "Fanta 500ml", price: 70, category: "Cold Drinks", img: "https://images.unsplash.com/photo-1625772299848-391f1e710563?w=400"},
      {id: 407, name: "Sweet Lassi", price: 100, category: "Cold Drinks", img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400"}
    ]
  },
  {
    id: 5, 
    name: "Fast Food Corner", 
    rating: 4.2,
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500",
    dishes: [
      {id: 501, name: "Club Sandwich", price: 280, category: "Fast Food", img: "https://images.unsplash.com/photo-1521390188846-e4521a75b9e7?w=400"},
      {id: 502, name: "Beef Burger", price: 320, category: "Fast Food", img: "https://images.unsplash.com/photo-1572802419224-686b7e2f2520?w=400"},
      {id: 503, name: "Hot Dog", price: 180, category: "Fast Food", img: "https://images.unsplash.com/photo-1612392061786-d5d4e9b4d06e?w=400"},
      {id: 504, name: "Chicken Nuggets", price: 350, category: "Fast Food", img: "https://images.unsplash.com/photo-1562967914-608e0a3e71b6?w=400"},
      {id: 505, name: "Loaded Fries", price: 250, category: "Fast Food", img: "https://images.unsplash.com/photo-1630384039424-6d5e293c6e2e?w=400"},
      {id: 506, name: "7UP 500ml", price: 70, category: "Cold Drinks", img: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=400"},
      {id: 507, name: "Butterscotch Ice Cream", price: 120, category: "Ice Cream", img: "https://images.unsplash.com/photo-1567206563064-9f365166b862?w=400"}
    ]
  }
];

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [customerData, setCustomerData] = useState({name: '', phone: '', address: ''});
  const [paymentMethod, setPaymentMethod] = useState('cash');

  useEffect(() => {
    const savedCart = getFromLocalStorage('foodiehub_cart');
    if (savedCart) setCart(savedCart);
  }, []);

  useEffect(() => {
    updateCartStorage(cart);
  }, );

  const handleLogin = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    setUser({name});
    setCustomerData({...customerData, name});
    setPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    updateCartStorage([]);
    setPage('home');
  };

  const addToCart = (dish, restaurant) => {
    setCart([...cart, {...dish, restaurant: restaurant.name}]);
    alert(`${dish.name} added to cart!`);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i!== index));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = (e) => {
    e.preventDefault();
    if (!validatePhone(customerData.phone)) {
      alert('Please enter valid 11 digit phone number');
      return;
    }
    alert(`Order Placed Successfully!\n\nTotal: ${formatPrice(totalPrice)}\nPayment: ${paymentMethod}\nDelivery Address: ${customerData.address}\n\nThank you ${user.name}!`);
    setCart([]);
    updateCartStorage([]);
    setPage('home');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-orange-500 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold cursor-pointer" onClick={() => setPage('home')}>🍔 FoodieHub</h1>
          <div className="flex gap-6 items-center">
            <button onClick={() => setPage('cart')} className="font-semibold text-lg">
              Cart ({cart.length})
            </button>
            {user ? (
              <>
                <span className="font-medium">Hi, {user.name}</span>
                <button onClick={handleLogout} className="bg-white text-orange-500 px-4 py-2 rounded-lg font-semibold">Logout</button>
              </>
            ) : (
              <button onClick={() => setPage('login')} className="bg-white text-orange-500 px-4 py-2 rounded-lg font-semibold">Sign In</button>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">

        {/* Home - 5 Restaurants */}
        {page === 'home' && (
          <div>
            <h2 className="text-4xl font-bold mb-8 text-center">All Restaurants - 5 Options</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-8">
              {restaurants.map(res => (
                <div key={res.id} className="bg-white rounded-xl shadow-lg card-hover cursor-pointer overflow-hidden"
                     onClick={() => {setSelectedRestaurant(res); setPage('restaurant')}}>
                  <img src={res.img} className="w-full h-56 object-cover" alt={res.name}/>
                  <div className="p-5">
                    <h3 className="text-2xl font-bold mb-2">{res.name}</h3>
                    <p className="text-yellow-500 text-lg">⭐ {res.rating}</p>
                    <p className="text-sm text-gray-500 mt-3">7 Items: Desi Food, Fast Food, Ice Cream, Cold Drinks</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Restaurant - 7 Dishes */}
        {page === 'restaurant' && selectedRestaurant && (
          <div>
            <button onClick={() => setPage('home')} className="mb-6 text-orange-500 font-bold text-lg">← Back to Restaurants</button>
            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-2">{selectedRestaurant.name}</h2>
              <p className="text-yellow-500 text-xl">⭐ {selectedRestaurant.rating}</p>
            </div>
            <h3 className="text-3xl font-semibold mb-6">All 7 Dishes</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {selectedRestaurant.dishes.map(dish => (
                <div key={dish.id} className="bg-white rounded-xl shadow-md p-4 card-hover">
                  <img src={dish.img} className="w-full h-48 object-cover rounded-lg mb-3" alt={dish.name}/>
                  <h4 className="text-xl font-bold mb-1">{dish.name}</h4>
                  <span className="category-badge">{dish.category}</span>
                  <p className="text-gray-700 text-lg font-semibold mt-2">{formatPrice(dish.price)}</p>
                  <button onClick={() => addToCart(dish, selectedRestaurant)} className="btn-primary mt-3">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cart */}
        {page === 'cart' && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Your Cart</h2>
            {cart.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-2xl text-gray-400">Cart is empty</p>
                <button onClick={() => setPage('home')} className="btn-primary mt-6 max-w-xs mx-auto">Browse Restaurants</button>
              </div>
            ) : (
              <>
                {cart.map((item, i) => (
                  <div key={i} className="bg-white p-5 rounded-xl mb-3 flex justify-between items-center shadow">
                    <div>
                      <p className="font-bold text-lg">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.restaurant} • {item.category}</p>
                    </div>
                    <div className="flex gap-6 items-center">
                      <p className="font-bold text-xl text-orange-500">{formatPrice(item.price)}</p>
                      <button onClick={() => removeFromCart(i)} className="text-red-500 font-bold text-lg">Remove</button>
                    </div>
                  </div>
                ))}
                <div className="bg-white p-6 rounded-xl mt-6 shadow-lg">
                  <h3 className="text-3xl font-bold text-center mb-4">Total: {formatPrice(totalPrice)}</h3>
                  <button onClick={() => user ? setPage('checkout') : setPage('login')} className="btn-secondary">
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Login */}
        {page === 'login' && (
          <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-xl mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Sign In</h2>
            <form onSubmit={handleLogin}>
              <input name="name" placeholder="Enter Your Name" required className="input-field"/>
              <input name="email" type="email" placeholder="Enter Email" required className="input-field"/>
              <button type="submit" className="btn-primary">Sign In</button>
            </form>
          </div>
        )}

        {/* Checkout */}
        {page === 'checkout' && (
          <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-xl mt-10">
            <h2 className="text-3xl font-bold mb-8 text-center">Checkout</h2>
            <form onSubmit={handleOrder}>
              <h3 className="font-bold text-lg mb-4">Customer Data</h3>
              <input value={customerData.name} onChange={e => setCustomerData({...customerData, name: e.target.value})}
                     placeholder="Full Name" required className="input-field"/>
              <input value={customerData.phone} onChange={e => setCustomerData({...customerData, phone: e.target.value})}
                     placeholder="Phone - 11 digits" required className="input-field"/>
              <textarea value={customerData.address} onChange={e => setCustomerData({...customerData, address: e.target.value})}
                        placeholder="Complete Delivery Address" required rows="3" className="input-field"></textarea>

              <h3 className="font-bold text-lg mb-4 mt-6">Payment Method</h3>
              <label className="flex items-center mb-3 p-3 border rounded-lg cursor-pointer">
                <input type="radio" checked={paymentMethod==='cash'} onChange={() => setPaymentMethod('cash')}/>
                <span className="ml-3 font-medium">Cash on Delivery</span>
              </label>
              <label className="flex items-center mb-6 p-3 border rounded-lg cursor-pointer">
                <input type="radio" checked={paymentMethod==='card'} onChange={() => setPaymentMethod('card')}/>
                <span className="ml-3 font-medium">Card Payment - Demo Only</span>
              </label>

              {paymentMethod === 'card' && (
                <div className="border-2 border-orange-200 p-4 rounded-lg mb-6 bg-orange-50">
                  <input placeholder="Card Number" className="input-field mb-3"/>
                  <div className="flex gap-3">
                    <input placeholder="MM/YY" className="input-field w-1/2"/>
                    <input placeholder="CVV" className="input-field w-1/2"/>
                  </div>
                  <p className="text-xs text-gray-500">*Demo mode. Real payment needs Stripe integration</p>
                </div>
              )}

              <h3 className="font-bold text-3xl text-center mb-6 text-orange-500">Total: {formatPrice(totalPrice)}</h3>
              <button type="submit" className="btn-secondary">Place Order Now</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
