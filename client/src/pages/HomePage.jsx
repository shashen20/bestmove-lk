import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSearch from '../components/HeroSearch';
import PropertyCard from '../components/PropertyCard';
import { mockProperties } from '../data/mockProperties';
import { ArrowRight, ShieldCheck, Map, Sparkles } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function HomePage() {
  const [properties, setProperties] = useState(mockProperties);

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

  const featuredList = properties.filter((item) => item.featured);
  const featuredProperties =
    featuredList.length > 0 ? featuredList.slice(0, 6) : properties.slice(0, 6);

  return (
    <div>
      {/* Main Search Banner */}
      <HeroSearch />

      {/* Featured Properties Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
              Featured Properties in Sri Lanka
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Handpicked lands, houses, and apartments available right now
            </p>
          </div>
          <Link
            to="/listings"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark hover:text-emerald-600 transition"
          >
            View all properties
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Why Bestmove Section */}
      <section className="bg-gray-100 py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-extrabold text-brand-dark text-center mb-10">
            Why choose Bestmove.lk?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <ShieldCheck className="w-8 h-8 text-emerald-500 mb-3" />
              <h3 className="font-bold text-lg text-brand-dark mb-2">
                Clear Deed & Verified
              </h3>
              <p className="text-sm text-gray-600">
                Every listing highlights deed status (Sinnakkara / Bim Saviya), road access, and utilities upfront.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <h3 className="font-bold text-lg text-brand-dark mb-2">
                Islandwide Search
              </h3>
              <p className="text-sm text-gray-600">
                Filter easily by District, City, Perches/Acres, and LKR budget—from Horana to Colombo and Kandy.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <Sparkles className="w-8 h-8 text-emerald-500 mb-3" />
              <h3 className="font-bold text-lg text-brand-dark mb-2">
                Direct Owner & Agent Contact
              </h3>
              <p className="text-sm text-gray-600">
                Connect directly with property owners and trusted Sri Lankan real estate agencies with zero hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}