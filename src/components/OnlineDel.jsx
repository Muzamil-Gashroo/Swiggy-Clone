import { useState, useEffect } from 'react'
import Card from './Card';
import { LuSettings2 } from "react-icons/lu";
import { RxCaretDown, RxCross1 } from "react-icons/rx";
import { API } from "../apiConfig";
import { useContext } from "react";
import { LocationContext } from "./LocationContext";

export default function OnlineDel(props) {
  const { locationName } = useContext(LocationContext);
  const [isSortOpen, setSortOpen] = useState(false);
  const [isFilterOpen, setFilterOpen] = useState(false);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [data, setData] = useState([]);
  
  // Get searchQuery from props with default empty string
  const searchQuery = props?.searchQuery || '';

  const [rating4, setRating4] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [sortOption, setSortOption] = useState('default'); 

  useEffect(() => {
    fetchTopRestaurants();
  }, []);

  async function fetchTopRestaurants() {
    try {
      const res = await fetch(API.TOP_RESTAURANTS);
      const json = await res.json();
      setAllRestaurants(Array.isArray(json) ? json : []);
      setData(Array.isArray(json) ? json : []);
      // console.log('TOP_RESTAURANTS:', json);
    } catch (err) {
      console.error('fetchTopRestaurants error', err);
      setAllRestaurants([]);
      setData([]);
    }
  }

  useEffect(() => {
    applyFiltersAndSort(searchQuery);
  }, [allRestaurants, rating4, onlyOffers, sortOption, searchQuery]);

  // Search function to filter restaurants based on search query
  function searchRestaurants(restaurants, query) {
    if (!query) return restaurants;
    
    const searchTerm = query.toLowerCase();
    return restaurants.filter(restaurant => {
      return restaurant?.title?.toLowerCase().includes(searchTerm);
    });
  }

  function hasOffer(r) {
    return Boolean(r && r.offer && String(r.offer).trim());
  }

  function getRating(r) {
    return Number(r?.rating ?? 0);
  }

  function getMinTime(r) {
    return Number(r?.minTime ?? r?.deliveryMin ?? 0);
  }

  function applyFiltersAndSort(searchQuery = '') {
    let result = Array.isArray(allRestaurants) ? [...allRestaurants] : [];

    // Apply search filter first
    result = searchRestaurants(result, searchQuery);

    // Apply other filters
    if (rating4) result = result.filter(r => getRating(r) >= 4);
    if (onlyOffers) result = result.filter(r => hasOffer(r));

    // Apply sorting
    if (sortOption === 'fastest') {
      result.sort((a, b) => getMinTime(a) - getMinTime(b));
    } else if (sortOption === 'ratingDesc') {
      result.sort((a, b) => getRating(b) - getRating(a));
    } else if (sortOption === 'ratingAsc') {
      result.sort((a, b) => getRating(a) - getRating(b));
    }

    setData(result);
  }

  const ResOptions = [
    { name: "Filter", icon: <LuSettings2 />, action: () => setFilterOpen(true) },
    { name: "Sort By", icon: <RxCaretDown />, action: () => setSortOpen(true) },
  ];

  return (
    <div className='max-w-[1200px] p-4 mx-auto'>
      <div className='flex mb-4 mt-6 items-center justify-between'>
        <div className='font-bold text-[25px]'>
          Restaurants with online food delivery {locationName && `in ${locationName}`}
        </div>
      </div>

      <div className='flex list-none mt-2 mb-8 cursor-pointer gap-8'>
        {ResOptions.map((option, index) => (
          <li
            onClick={option.action}
            key={index}
            className='flex p-3 rounded-md shadow items-center text-[17px] font-semibold gap-1 cursor-pointer'
          >
            {option.name}
            {option.icon}
          </li>
        ))}
      </div>

      <div className='grid grid-cols-4 gap-3 cursor-pointer'>
        {data.map((d, i) => <Card {...d} key={d.id ?? i} />)}
      </div>

      <hr className='mt-8 border-t-2' />

      {isFilterOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-start z-50 pt-24">
          <div className="bg-white w-[400px] rounded-2xl shadow-xl p-6 relative">
            <h2 className="text-xl font-bold mb-4">Filter</h2>

            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={rating4} onChange={() => setRating4(v => !v)} />
                Rating 4.0+
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={onlyOffers} onChange={() => setOnlyOffers(v => !v)} />
                Offers
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => { setFilterOpen(false); applyFiltersAndSort(); }} className="px-4 py-2 bg-gray-100 rounded">Apply</button>
              <button onClick={() => { setRating4(false); setOnlyOffers(false); setFilterOpen(false); }} className="px-4 py-2 bg-red-50 text-red-600 rounded">Reset</button>
            </div>

            <button onClick={() => setFilterOpen(false)} className="absolute top-3 right-3 text-gray-600 hover:text-black">
              <RxCross1 />
            </button>
          </div>
        </div>
      )}

      {isSortOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-[400px] rounded-2xl shadow-xl p-6 relative">
            <h2 className="text-xl font-bold mb-4">Sort</h2>

            <div className="space-y-3">
              <button className={`w-full text-left p-2 rounded ${sortOption === 'fastest' ? 'bg-gray-100' : ''}`} onClick={() => { setSortOption('fastest'); setSortOpen(false); }}>
                Delivery Time: Fastest
              </button>

              <button className={`w-full text-left p-2 rounded ${sortOption === 'ratingDesc' ? 'bg-gray-100' : ''}`} onClick={() => { setSortOption('ratingDesc'); setSortOpen(false); }}>
                Rating: High to Low
              </button>

              <button className={`w-full text-left p-2 rounded ${sortOption === 'ratingAsc' ? 'bg-gray-100' : ''}`} onClick={() => { setSortOption('ratingAsc'); setSortOpen(false); }}>
                Rating: Low to High
              </button>

              <button className={`w-full text-left p-2 rounded ${sortOption === 'default' ? 'bg-gray-100' : ''}`} onClick={() => { setSortOption('default'); setSortOpen(false); }}>
                Default
              </button>
            </div>

            <button onClick={() => setSortOpen(false)} className="absolute top-3 right-3 text-gray-600 hover:text-black">
              <RxCross1 />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}