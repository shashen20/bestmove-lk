import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Home className="w-6 h-6 text-brand-accent" />
              <span className="text-2xl font-extrabold text-white">
                best<span className="text-brand-accent">move</span>.lk
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Sri Lanka’s trusted property and land marketplace. Find bare lands, houses, apartments, and commercial properties islandwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Explore Properties</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/listings?type=Buy" className="hover:text-brand-accent">Properties for Sale</Link></li>
              <li><Link to="/listings?type=Rent" className="hover:text-brand-accent">Properties for Rent</Link></li>
              <li><Link to="/listings?propertyType=Land" className="hover:text-brand-accent">Bare Lands & Estates</Link></li>
              <li><Link to="/post-ad" className="hover:text-brand-accent">Post Your Property</Link></li>
            </ul>
          </div>

          {/* Popular Locations */}
          <div>
            <h4 className="text-white font-semibold mb-3">Popular Districts</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Colombo & Suburbs</li>
              <li>Kalutara (Horana, Panadura)</li>
              <li>Kandy & Central Province</li>
              <li>Galle & Southern Coast</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Bestmove Sri Lanka. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Built for Sri Lankan Real Estate</p>
        </div>
      </div>
    </footer>
  );
}