import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { mockProperties } from '../data/mockProperties';
import { SlidersHorizontal } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ListingsPage() {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState(mockProperties);

  const [listingType, setListingType] = useState(searchParams.get('type') || 'All');
  const [propertyType, setPropertyType] = useState(searchParams.get('propertyType') || 'All');
  const [location, setLocation] = useState(searchParams.get('location') || '');

  useEffect(() => {
    fetch(`${API_BASE}/api/properties`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProperties(data);
        }
      })
      .catch(() => {
        setProperties(mockProperties);
      });
  }, []);

  useEffect(() => {
    setListingType(searchParams.get('type') || 'All');
    setPropertyType(searchParams.get('propertyType') || 'All');
    setLocation(searchParams.get('location') || '');
  }, [searchParams]);

  const filteredProperties = properties.filter((item) => {
    const matchesListingType = listingType === 'All' || item.listingType === listingType;
    const matchesPropertyType = propertyType === 'All' || item.propertyType === propertyType;
    const matchesLocation =
      !location.trim() ||
      item.city.toLowerCase().includes(location.toLowerCase()) ||
      item.district.toLowerCase().includes(location.toLowerCase()) ||
      item.title.toLowerCase().includes(location.toLowerCase());

    return matchesListingType && matchesPropertyType && matchesLocation;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-8">
        <div className="flex items-center gap-2 text-sm font-bold text-brand-dark mb-3">
          <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
          <span>Filter Properties</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <select
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white"
          >
            <option value="All">Buy & Rent (All)</option>
            <option value="Buy">For Sale</option>
            <option value="Rent">To Rent</option>
          </select>

          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white"
          >
            <option value="All">All Property Types</option>
            <option value="Land">Bare Land</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Commercial">Commercial</option>
          </select>

          <input
            type="text"
            placeholder="Search city or district..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="px-3 py-2.5 border border-gray-300 rounded-xl text-sm sm:col-span-2"
          />
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-brand-dark">
          {filteredProperties.length} {filteredProperties.length === 1 ? 'Property' : 'Properties'} Found
        </h1>
      </div>

      {/* Results Grid */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <p className="text-gray-600 font-medium mb-2">
            No properties matched your search criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setListingType('All');
              setPropertyType('All');
              setLocation('');
            }}
            className="mt-2 bg-brand-dark text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}