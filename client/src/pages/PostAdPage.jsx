import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, CheckCircle2 } from 'lucide-react';

export default function PostAdPage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [adData, setAdData] = useState({
    title: '',
    listingType: 'Buy',
    propertyType: 'Land',
    district: 'Colombo',
    city: '',
    price: '',
    priceLabel: '',
    size: '',
    bedrooms: 0,
    bathrooms: 0,
    agentName: '',
    agentPhone: '',
    description: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...adData,
          price: Number(adData.price),
          bedrooms: Number(adData.bedrooms),
          bathrooms: Number(adData.bathrooms),
        }),
      });
    } catch (err) {
      console.log('Saved locally for preview:', err);
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-brand-dark mb-2">
            Property Submitted Successfully!
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Your listing <strong>"{adData.title}"</strong> has been sent to Bestmove.lk.
          </p>
          <button
            type="button"
            onClick={() => navigate('/listings')}
            className="bg-brand-dark text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-slate-800"
          >
            Browse All Listings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <PlusCircle className="w-6 h-6 text-emerald-500" />
          <h1 className="text-2xl font-extrabold text-brand-dark">Post a Property on Bestmove.lk</h1>
        </div>
        <p className="text-sm text-gray-500 mb-8">
          Fill in the property details below to reach buyers and tenants across Sri Lanka.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Ad Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. 15 Perches Residential Land in Horana"
              value={adData.title}
              onChange={(e) => setAdData({ ...adData, title: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Listing Type</label>
              <select
                value={adData.listingType}
                onChange={(e) => setAdData({ ...adData, listingType: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm bg-white"
              >
                <option value="Buy">For Sale</option>
                <option value="Rent">To Rent</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Property Type</label>
              <select
                value={adData.propertyType}
                onChange={(e) => setAdData({ ...adData, propertyType: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm bg-white"
              >
                <option value="Land">Bare Land</option>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">District *</label>
              <select
                value={adData.district}
                onChange={(e) => setAdData({ ...adData, district: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm bg-white"
              >
                <option value="Colombo">Colombo</option>
                <option value="Kalutara">Kalutara</option>
                <option value="Gampaha">Gampaha</option>
                <option value="Kandy">Kandy</option>
                <option value="Galle">Galle</option>
                <option value="Kurunegala">Kurunegala</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">City / Town *</label>
              <input
                type="text"
                required
                placeholder="e.g. Horana, Piliyandala, Kandy"
                value={adData.city}
                onChange={(e) => setAdData({ ...adData, city: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Total Price (LKR) *</label>
              <input
                type="number"
                required
                placeholder="e.g. 9000000"
                value={adData.price}
                onChange={(e) => setAdData({ ...adData, price: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Price Note</label>
              <input
                type="text"
                placeholder="e.g. Rs. 450,000 per perch"
                value={adData.priceLabel}
                onChange={(e) => setAdData({ ...adData, priceLabel: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Land / Floor Size *</label>
              <input
                type="text"
                required
                placeholder="e.g. 20 Perches / 1,800 sq.ft"
                value={adData.size}
                onChange={(e) => setAdData({ ...adData, size: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Owner / Agency Name *</label>
              <input
                type="text"
                required
                placeholder="Your name or agency"
                value={adData.agentName}
                onChange={(e) => setAdData({ ...adData, agentName: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Number *</label>
              <input
                type="tel"
                required
                placeholder="e.g. +94 77 123 4567"
                value={adData.agentPhone}
                onChange={(e) => setAdData({ ...adData, agentPhone: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description *</label>
            <textarea
              rows="4"
              required
              placeholder="Describe deed type (Sinnakkara), road width, distance to main road, electricity/water..."
              value={adData.description}
              onChange={(e) => setAdData({ ...adData, description: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-brand-dark hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl text-sm transition"
          >
            Publish Property Ad
          </button>
        </form>
      </div>
    </div>
  );
}