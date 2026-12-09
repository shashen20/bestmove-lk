import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize2, Phone } from 'lucide-react';

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      {/* Image & Badges */}
      <Link to={`/property/${property.id}`} className="relative block h-52 overflow-hidden bg-gray-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
        <span className="absolute top-3 left-3 bg-brand-dark text-white text-xs font-bold px-3 py-1 rounded-full">
          {property.listingType === 'Buy' ? 'For Sale' : 'For Rent'}
        </span>
        <span className="absolute top-3 right-3 bg-white/95 text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-md">
          {property.propertyType}
        </span>
      </Link>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-xl font-extrabold text-brand-dark mb-1">
            Rs. {property.price.toLocaleString()}
          </div>
          <div className="text-xs font-medium text-emerald-700 mb-2">
            {property.priceLabel}
          </div>

          <Link
            to={`/property/${property.id}`}
            className="font-bold text-gray-900 hover:text-brand-dark line-clamp-2 text-base mb-2 block"
          >
            {property.title}
          </Link>

          <div className="flex items-center text-gray-500 text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1 text-gray-400 shrink-0" />
            <span>{property.city}, {property.district}</span>
          </div>
        </div>

        {/* Specs & Footer */}
        <div>
          <div className="flex items-center gap-4 text-xs text-gray-600 border-t border-gray-100 pt-3 mb-3">
            <span className="flex items-center gap-1 font-medium">
              <Maximize2 className="w-3.5 h-3.5 text-gray-400" />
              {property.size}
            </span>
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <BedDouble className="w-3.5 h-3.5 text-gray-400" />
                {property.bedrooms} Beds
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-gray-400" />
                {property.bathrooms} Baths
              </span>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{property.addedDate}</span>
            <Link
              to={`/property/${property.id}`}
              className="inline-flex items-center gap-1 font-semibold text-brand-dark hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}