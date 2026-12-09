import { Link } from 'react-router-dom';
import { Home, PlusCircle, Heart, User } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-brand-dark text-brand-accent p-2 rounded-lg">
            <Home className="w-6 h-6" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-brand-dark">
            best<span className="text-emerald-500">move</span>
            <span className="text-xs font-semibold ml-1 text-gray-500">.lk</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
          <Link to="/listings?type=Buy" className="hover:text-brand-dark transition">
            Buy
          </Link>
          <Link to="/listings?type=Rent" className="hover:text-brand-dark transition">
            Rent
          </Link>
          <Link to="/listings?propertyType=Land" className="hover:text-brand-dark transition">
            Lands
          </Link>
          <Link to="/listings?propertyType=Commercial" className="hover:text-brand-dark transition">
            Commercial
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            to="/post-ad"
            className="flex items-center gap-1.5 bg-brand-dark text-white hover:bg-slate-800 px-4 py-2 rounded-lg text-sm font-semibold transition"
          >
            <PlusCircle className="w-4 h-4 text-brand-accent" />
            <span>Post Ad</span>
          </Link>
          <button
            type="button"
            className="hidden sm:flex items-center gap-1.5 border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium transition"
          >
            <User className="w-4 h-4" />
            <span>Sign in</span>
          </button>
        </div>
      </div>
    </header>
  );
}