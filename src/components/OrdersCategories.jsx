import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { API } from '../apiConfig';
import { IoMdArrowRoundBack } from 'react-icons/io';

export default function OrdersCategories() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedItem = location.state?.item || new URLSearchParams(location.search).get('item') || '';

  const [loading, setLoading] = useState(true);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    if (!selectedItem) {
      setLoading(false);
      return;
    }

    const fetchMatches = async () => {
      setLoading(true);
      try {
        const res = await fetch(API.TOP_RESTAURANTS);
        const restaurants = await res.json();
        const list = Array.isArray(restaurants) ? restaurants : [];

        // For each restaurant, fetch its menu and check if the selected item exists
        const checks = await Promise.all(
          list.map(async (r) => {
            try {
              const menuRes = await fetch(API.GET_MENU_BY_ID(r.id));
              if (!menuRes.ok) return null;
              const menuJson = await menuRes.json();
              const menuItems = Array.isArray(menuJson?.menu) ? menuJson.menu : [];
              const lower = selectedItem.toLowerCase();
              const matched = menuItems.filter(mi => String(mi.item || mi.name || '').toLowerCase().includes(lower));
              if (matched.length > 0) return { ...r, matchedMenu: matched };
              return null;
            } catch (err) {
              return null;
            }
          })
        );

        setMatches(checks.filter(Boolean));
      } catch (err) {
        console.error('OrdersCategories fetch error', err);
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [selectedItem]);

  return (
    <div className="max-w-[1200px] mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-700">
          <IoMdArrowRoundBack />
          <span>Back</span>
        </button>
        <h2 className="text-2xl font-bold">Restaurants with "{selectedItem}"</h2>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No restaurants found with "{selectedItem}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matches.map(r => (
            <div key={r.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {r.image && (
                <img src={API.BACKEND_IMAGES + r.image} alt={r.title || r.name} className="w-full h-44 object-cover" />
              )}
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{r.title || r.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{r.name || r.place}</p>
                <div className="space-y-2">
                  {r.matchedMenu.map((mi, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">{mi.item || mi.name}</div>
                        {mi.description && <div className="text-gray-500 text-sm">{mi.description}</div>}
                      </div>
                      <div className="text-gray-700 font-semibold">{mi.price ? `₹${mi.price}` : ''}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => navigate('/orders', { state: { restaurant: r } })} className="px-4 py-2 bg-orange-500 text-white rounded">View Restaurant</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

