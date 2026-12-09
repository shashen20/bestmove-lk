import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockProperties } from '../data/mockProperties';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Phone,
  Mail,
  ArrowLeft,
  CheckCircle2,
  Building2,
} from 'lucide-react';

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(
    mockProperties.find((item) => item.id === Number(id)) || null
  );
  const [loading, setLoading] = useState(true);

  const [inquirySent, setInquirySent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: 'Hi, I am interested in this property. Please contact me with more details.',
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/properties/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then((data) => {
        setProperty(data);
        setLoading(false);
      })
      .catch(() => {
        const fallback = mockProperties.find((item) => item.id === Number(id)) || null;
        setProperty(fallback);
        setLoading(false);
      });
  }, [id]);

  if (loading && !property) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-gray-500">
        Loading property details...
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-brand-dark mb-3">Property not found</h2>
        <Link to="/listings" className="text-emerald-600 font-semibold hover:underline">
          ← Back to all listings
        </Link>
      </div>
    );
  }

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/listings"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-brand-dark mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to listings</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Image & Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl overflow-hidden bg-gray-100 h-72 sm:h-96 border border-gray-200">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-brand-dark text-white text-xs font-bold px-3 py-1 rounded-full">
                {property.listingType === 'Buy' ? 'For Sale' : 'For Rent'}
              </span>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                {property.propertyType}
              </span>
              <span className="text-xs text-gray-400 ml-auto">{property.addedDate}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark mb-2">
              {property.title}
            </h1>

            <div className="flex items-center text-gray-600 text-sm mb-6">
              <MapPin className="w-4 h-4 mr-1.5 text-emerald-600" />
              <span>
                {property.city}, {property.district} District
              </span>
            </div>

            {/* Key Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-100 mb-6">
              <div>
                <span className="text-xs text-gray-400 block">Land / Floor Size</span>
                <span className="font-bold text-sm text-gray-900 flex items-center gap-1.5 mt-1">
                  <Maximize2 className="w-4 h-4 text-emerald-600" />
                  {property.size}
                </span>
              </div>
              {property.bedrooms > 0 && (
                <div>
                  <span className="text-xs text-gray-400 block">Bedrooms</span>
                  <span className="font-bold text-sm text-gray-900 flex items-center gap-1.5 mt-1">
                    <BedDouble className="w-4 h-4 text-emerald-600" />
                    {property.bedrooms} Bedrooms
                  </span>
                </div>
              )}
              {property.bathrooms > 0 && (
                <div>
                  <span className="text-xs text-gray-400 block">Bathrooms</span>
                  <span className="font-bold text-sm text-gray-900 flex items-center gap-1.5 mt-1">
                    <Bath className="w-4 h-4 text-emerald-600" />
                    {property.bathrooms} Bathrooms
                  </span>
                </div>
              )}
              <div>
                <span className="text-xs text-gray-400 block">Property Type</span>
                <span className="font-bold text-sm text-gray-900 flex items-center gap-1.5 mt-1">
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  {property.propertyType}
                </span>
              </div>
            </div>

            <h2 className="text-lg font-bold text-brand-dark mb-2">Property Description</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{property.description}</p>
          </div>
        </div>

        {/* Right Column: Price & Contact Agent Box */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm sticky top-24">
            <div className="text-xs font-semibold text-gray-400 uppercase">Asking Price</div>
            <div className="text-3xl font-extrabold text-brand-dark mt-1">
              Rs. {property.price.toLocaleString()}
            </div>
            <div className="text-sm font-medium text-emerald-700 mb-6">{property.priceLabel}</div>

            <div className="bg-gray-50 p-4 rounded-xl mb-6">
              <div className="text-xs text-gray-500">Listed by</div>
              <div className="font-bold text-gray-900">{property.agentName}</div>
              <a
                href={`tel:${property.agentPhone}`}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-brand-dark text-white py-2.5 px-4 rounded-xl text-sm font-bold hover:bg-slate-800 transition"
              >
                <Phone className="w-4 h-4 text-brand-accent" />
                <span>Call {property.agentPhone}</span>
              </a>
            </div>

            {inquirySent ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <div className="font-bold text-emerald-900 text-sm">Inquiry Sent!</div>
                <p className="text-xs text-emerald-700 mt-1">
                  {property.agentName} will contact you shortly on {formData.phone}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3">
                <div className="text-sm font-bold text-brand-dark flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-emerald-600" />
                  <span>Send an Inquiry</span>
                </div>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Your Mobile Number (e.g. 077 123 4567)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm"
                />
                <textarea
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-emerald-400 text-brand-dark font-bold py-3 rounded-xl text-sm transition"
                >
                  Request Details / Site Visit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}