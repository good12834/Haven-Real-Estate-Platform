import { useState } from 'react';
import { createProperty, updateProperty } from '../api/endpoints';

const PROPERTY_TYPES = ['house', 'apartment', 'condo', 'townhouse', 'land', 'commercial', 'villa', 'studio'];
const AMENITY_OPTIONS = [
  'pool', 'gym', 'parking', 'garden', 'balcony', 'elevator', 'security',
  'air_conditioning', 'heating', 'wifi', 'pet_friendly', 'laundry',
  'fireplace', 'garage', 'waterfront', 'mountain_view', 'city_view',
];

const emptyForm = {
  title: '',
  description: '',
  listingType: 'sale',
  propertyType: 'house',
  price: { amount: '', period: 'total', negotiable: false },
  fees: { hoa: 0, tax: 0, serviceFee: 0 },
  address: { street: '', city: '', state: '', zipCode: '', country: 'USA' },
  location: { coordinates: ['', ''] },
  details: { bedrooms: '', bathrooms: '', areaSqft: '', yearBuilt: '', floors: 1, parkingSpaces: 0 },
  amenities: [],
  images: [{ url: '', isPrimary: true }],
};

export default function PropertyForm({ initial, onSaved, onCancel }) {
  const [form, setForm] = useState(initial || emptyForm);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (path, value) => {
    setForm((f) => {
      const next = structuredClone(f);
      const keys = path.split('.');
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const toggleAmenity = (a) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a],
    }));
  };

  const updateImage = (idx, url) => {
    setForm((f) => {
      const images = [...f.images];
      images[idx] = { ...images[idx], url };
      return { ...f, images };
    });
  };

  const addImageField = () => setForm((f) => ({ ...f, images: [...f.images, { url: '', isPrimary: false }] }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const payload = {
        ...form,
        price: { ...form.price, amount: Number(form.price.amount) },
        fees: {
          hoa: Number(form.fees.hoa) || 0,
          tax: Number(form.fees.tax) || 0,
          serviceFee: Number(form.fees.serviceFee) || 0,
        },
        location: { coordinates: [Number(form.location.coordinates[0]), Number(form.location.coordinates[1])] },
        details: {
          ...form.details,
          bedrooms: Number(form.details.bedrooms),
          bathrooms: Number(form.details.bathrooms),
          areaSqft: Number(form.details.areaSqft),
          yearBuilt: form.details.yearBuilt ? Number(form.details.yearBuilt) : undefined,
          floors: Number(form.details.floors) || 1,
          parkingSpaces: Number(form.details.parkingSpaces) || 0,
        },
        images: form.images.filter((i) => i.url.trim()),
      };

      const res = initial?._id
        ? await updateProperty(initial._id, payload)
        : await createProperty(payload);

      onSaved(res.data.data.property);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save listing. Check your inputs.');
    } finally {
      setBusy(false);
    }
  };

  const inputClass = 'w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400';
  const labelClass = 'block text-xs font-mono uppercase tracking-wide text-ink-400 mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-stone-50 border border-stone-200 rounded-2xl p-6">
      <div>
        <label className={labelClass}>Title</label>
        <input required className={inputClass} value={form.title} onChange={(e) => set('title', e.target.value)} />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          required
          minLength={20}
          className={`${inputClass} min-h-[100px]`}
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Listing type</label>
          <select className={inputClass} value={form.listingType} onChange={(e) => set('listingType', e.target.value)}>
            <option value="sale">For sale</option>
            <option value="rent">For rent</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Property type</label>
          <select className={inputClass} value={form.propertyType} onChange={(e) => set('propertyType', e.target.value)}>
            {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Price ($)</label>
          <input required type="number" min="0" className={inputClass} value={form.price.amount} onChange={(e) => set('price.amount', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Billing period</label>
          <select className={inputClass} value={form.price.period} onChange={(e) => set('price.period', e.target.value)}>
            <option value="total">Total (one-time)</option>
            <option value="month">Per month</option>
            <option value="year">Per year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>HOA fee ($/mo)</label>
          <input type="number" min="0" className={inputClass} value={form.fees.hoa} onChange={(e) => set('fees.hoa', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Tax ($/mo)</label>
          <input type="number" min="0" className={inputClass} value={form.fees.tax} onChange={(e) => set('fees.tax', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Service fee ($/mo)</label>
          <input type="number" min="0" className={inputClass} value={form.fees.serviceFee} onChange={(e) => set('fees.serviceFee', e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Street address</label>
          <input required className={inputClass} value={form.address.street} onChange={(e) => set('address.street', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>City</label>
          <input required className={inputClass} value={form.address.city} onChange={(e) => set('address.city', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>State</label>
          <input required className={inputClass} value={form.address.state} onChange={(e) => set('address.state', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Zip code</label>
          <input required className={inputClass} value={form.address.zipCode} onChange={(e) => set('address.zipCode', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Longitude</label>
          <input required type="number" step="any" className={inputClass} value={form.location.coordinates[0]} onChange={(e) => set('location.coordinates.0', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Latitude</label>
          <input required type="number" step="any" className={inputClass} value={form.location.coordinates[1]} onChange={(e) => set('location.coordinates.1', e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Bedrooms</label>
          <input required type="number" min="0" className={inputClass} value={form.details.bedrooms} onChange={(e) => set('details.bedrooms', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Bathrooms</label>
          <input required type="number" min="0" className={inputClass} value={form.details.bathrooms} onChange={(e) => set('details.bathrooms', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Area (sqft)</label>
          <input required type="number" min="0" className={inputClass} value={form.details.areaSqft} onChange={(e) => set('details.areaSqft', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Year built</label>
          <input type="number" className={inputClass} value={form.details.yearBuilt} onChange={(e) => set('details.yearBuilt', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Floors</label>
          <input type="number" min="1" className={inputClass} value={form.details.floors} onChange={(e) => set('details.floors', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Parking spaces</label>
          <input type="number" min="0" className={inputClass} value={form.details.parkingSpaces} onChange={(e) => set('details.parkingSpaces', e.target.value)} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Amenities</label>
        <div className="flex flex-wrap gap-2">
          {AMENITY_OPTIONS.map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => toggleAmenity(a)}
              className={`px-3 py-1.5 rounded-full text-xs border ${
                form.amenities.includes(a) ? 'bg-brass-500 border-brass-500 text-ink-800' : 'border-stone-300 text-ink-500'
              }`}
            >
              {a.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>Image URLs</label>
        <div className="space-y-2">
          {form.images.map((img, idx) => (
            <input
              key={idx}
              type="url"
              placeholder="https://..."
              className={inputClass}
              value={img.url}
              onChange={(e) => updateImage(idx, e.target.value)}
            />
          ))}
        </div>
        <button type="button" onClick={addImageField} className="text-xs text-brass-600 font-medium mt-2">
          + Add another image
        </button>
      </div>

      {error && <p className="text-clay-600 text-sm">{error}</p>}

      <div className="flex gap-3">
        <button type="submit" disabled={busy} className="px-6 py-2.5 rounded-lg bg-brass-500 hover:bg-brass-600 text-ink-800 font-semibold text-sm disabled:opacity-60">
          {busy ? 'Saving…' : initial?._id ? 'Update listing' : 'Publish listing'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="px-6 py-2.5 rounded-lg border border-stone-300 text-ink-600 text-sm">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
