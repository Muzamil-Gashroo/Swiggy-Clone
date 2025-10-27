import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { API } from "../apiConfig";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoCartOutline, IoTimeOutline } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

export default function Orders() {
  const location = useLocation();
  const navigate = useNavigate();
  const restaurant = location.state?.restaurant;
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);


  useEffect(() => {
    const fetchMenu = async () => {
      if (!restaurant?.id) {
        setLoading(false);
        return;
      }

      try {

        
        const response = await fetch(API.GET_MENU_BY_ID(restaurant.id), {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
        
      });


        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        // console.log("Menu data:", data);
        setMenuItems(data.menu || []);
      } catch (error) {
        console.error("Error fetching menu:", error);
        setMenuItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [restaurant]);

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(cart.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (!restaurant) {
    return (
      <div className=" max-w-[1200px] mx-auto p-6 text-center ">
        <p className="text-xl">No restaurant selected</p>
        <button onClick={() => navigate("/")} className="mt-4 px-6 py-2 bg-[#ff5200] text-white rounded-lg">
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-md relative">
        <img
          src={API.BACKEND_IMAGES + restaurant.image}
          alt={restaurant.title}
          className="w-full h-[300px] object-cover opacity-20"
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white">
          <div className="max-w-[1200px] mx-auto p-6 relative h-full flex flex-col justify-end">
            <button onClick={() => navigate(-1)} className="absolute top-6 left-6 flex items-center gap-2 text-gray-800 bg-white px-4 py-2 rounded-lg shadow-md">
              <IoMdArrowRoundBack size={24} />
              <span>Back</span>
            </button>
            
            <div className="flex gap-8 items-end">
              <img
                src={API.BACKEND_IMAGES + restaurant.image}
                alt={restaurant.title}
                className="w-[280px] h-[170px] rounded-lg object-cover shadow-lg"
              />
              
              <div className="flex-1 mb-4">
                <h1 className="text-4xl font-bold mb-2">{restaurant.title}</h1>
                <p className="text-gray-700">{restaurant.name}</p>
                <p className="text-gray-600 mb-4">{restaurant.place}</p>
                
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-lg">
                    <FaStar className="text-green-600" />
                    <span className="font-semibold">{restaurant.rating}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IoTimeOutline />
                    <span>{restaurant.minTime}-{restaurant.maxTime} mins</span>
                  </div>
                
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto p-6">
        <div className="flex gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-6">Menu</h2>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              </div>
            ) : menuItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No menu items available</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {menuItems.map((item, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center">
                     
                      <div>
                     
                       <h3 className="font-semibold text-lg">{item.item}</h3> 
                       <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                       <p className="text-gray-600 mt-2">₹{item.price}</p>
                     
                      </div>
                      <button
                        onClick={() => addToCart(item)}
                        className="px-6 py-2 bg-white text-green-600 border border-green-600 rounded-lg hover:bg-green-50 font-medium"
                      >
                        ADD
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="w-[320px]">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-6">
              <div className="flex items-center gap-3 mb-6">
                <IoCartOutline size={24} />
                <h2 className="text-xl font-bold">Cart</h2>
                <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-sm font-medium">
                  {cart.length} items
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">Your cart is empty</p>
                  <p className="text-gray-400 text-sm">Add items to proceed</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 max-h-[400px] overflow-auto mb-4">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b">
                        <div>
                          <p className="font-medium">{item.item}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center border rounded"
                            >
                              -
                            </button>
                            <span>{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center border rounded"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">₹{item.price * item.quantity}</p>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 text-sm mt-1"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between font-bold mb-2">
                      <span>Subtotal</span>
                      <span>₹{calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                      <span>Delivery Fee</span>
                      <span>₹30</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg mb-4">
                      <span>Total</span>
                      <span>₹{calculateTotal() + 30}</span>
                    </div>
                    <button 
                      onClick={() => alert("Checkout functionality coming soon!")}
                      className="w-full bg-[#ff5200] text-white py-3 rounded-lg hover:bg-[#ff6b2b]"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}