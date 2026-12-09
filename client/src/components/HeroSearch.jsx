import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';

export default function HeroSearch() {
  const navigate = useNavigate();
  const [listingType, setListingType] = useState('Buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('All');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('type', listingType);
    if (location.trim()) params.set('location', location.trim());
    if (propertyType !== 'All') params.set('propertyType', propertyType);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <section className="bg-brand-dark text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Find your next property in <span className="text-brand-accent">Sri Lanka</span>
        </h1>
        <p className="text-gray-300 text-base sm:text-lg mb-8">
          Search verified bare lands, houses, apartments, and commercial properties across the island.
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl text-gray-800">
          {/* Buy / Rent Tabs */}
          <div className="flex gap-2 mb-4 border-b border-gray-200 pb-3">
            {['Buy', 'Rent'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setListingType(tab)}
                className={`px-6 py-2 rounded-lg font-bold text-sm transition ${
                  listingType === tab
                    ? 'bg-brand-dark text-brand-accent'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab === 'Buy' ? 'For Sale' : 'To Rent'}
              </button>
            ))}
          </div>

          {/* Search Inputs */}
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-6 relative">
              <MapPin className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
              <input
                type="text"
                placeholder="City or District (e.g. Horana, Colombo, Galle)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-brand-dark"
              />
            </div>

            <div className="sm:col-span-3">
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-brand-dark"
              >
                <option value="All">All Property Types</option>
                <option value="Land">Bare Land</option>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full h-full bg-brand-accent hover:bg-emerald-400 text-brand-dark font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Search className="w-5 h-5" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}