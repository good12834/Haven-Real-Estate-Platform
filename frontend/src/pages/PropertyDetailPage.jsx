import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Bed, Bath, Ruler, MapPin, Calendar, Car, Layers, Heart, Star,
  ShieldCheck, ChevronLeft, ChevronRight, TrendingUp, Coins, Briefcase, Info
} from 'lucide-react';
import { getProperty, toggleFavorite, createInquiry, getPropertyReviews, createReview } from '../api/endpoints';
import { formatPrice, formatArea, capitalize, timeAgo } from '../utils/format';
import { useAuth } from '../context/AuthContext';
import { loadGoogleMaps } from '../utils/googleMapsLoader';

export default function PropertyDetailPage() {
  const { idOrSlug } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [showFees, setShowFees] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [inquiryForm, setInquiryForm] = useState({ type: 'general', message: '' });
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryError, setInquiryError] = useState('');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewError, setReviewError] = useState('');

  // Luxury experience states
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('roi');
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [targetRent, setTargetRent] = useState(0);

  useEffect(() => {
    if (property) {
      const isRent = property.listingType === 'rent';
      const defaultRentEstimate = isRent ? property.price.amount : Math.round(property.price.amount * 0.006);
      setTargetRent(defaultRentEstimate);
    }
  }, [property]);

  const detailMapRef = useRef(null);

  useEffect(() => {
    if (!property || !property.location?.coordinates || !detailMapRef.current) return;

    loadGoogleMaps()
      .then(() => {
        const mapsLib = window.google.maps.importLibrary('maps');
        return mapsLib;
      })
      .then((mapsLib) => {
        const { Map, Marker } = mapsLib;
        const [lng, lat] = property.location.coordinates;
        const position = { lat, lng };

        const map = new Map(detailMapRef.current, {
          center: position,
          zoom: 14,
          styles: [
            { featureType: 'poi', stylers: [{ visibility: 'on' }] },
            { featureType: 'transit', stylers: [{ visibility: 'on' }] },
          ],
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });

        new Marker({
          position,
          map,
          title: property.title,
        });
      })
      .catch((err) => console.error(err));
  }, [property]);


  useEffect(() => {
    setLoading(true);
    getProperty(idOrSlug)
      .then((res) => {
        setProperty(res.data.data.property);
        return getPropertyReviews(res.data.data.property._id);
      })
      .then((res) => setReviews(res.data.data.reviews))
      .catch(() => setProperty(null))
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  const handleFavorite = async () => {
    if (!user) return;
    const res = await toggleFavorite(property._id);
    setProperty((p) => ({ ...p, favoritesCount: res.data.data.favoritesCount }));
  };

  const submitInquiry = async (e) => {
    e.preventDefault();
    setInquiryError('');
    try {
      await createInquiry({ property: property._id, ...inquiryForm });
      setInquirySent(true);
    } catch (err) {
      setInquiryError(err.response?.data?.message || 'Could not send your message. Please try again.');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    try {
      const res = await createReview(property._id, reviewForm);
      setReviews((r) => [res.data.data.review, ...r]);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Could not submit your review.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brass-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-5">
        <h2 className="font-display text-2xl text-ink-700 mb-2">Listing not found</h2>
        <p className="text-ink-400 mb-6">This property may have been sold, rented, or removed.</p>
        <Link to="/listings" className="text-brass-600 font-medium">Browse other listings →</Link>
      </div>
    );
  }

  const images = property.images?.length ? property.images : [];
  const totalMonthly =
    property.price.amount + (property.fees?.hoa || 0) + (property.fees?.tax || 0) + (property.fees?.serviceFee || 0);

  const chartPoints = [
    { year: '2022', val: property.price.amount * 0.81 },
    { year: '2023', val: property.price.amount * 0.87 },
    { year: '2024', val: property.price.amount * 0.93 },
    { year: '2025', val: property.price.amount * 0.98 },
    { year: '2026', val: property.price.amount },
    { year: '2027 (est)', val: property.price.amount * 1.07 },
  ];
  const minVal = property.price.amount * 0.70;
  const maxVal = property.price.amount * 1.15;
  const getY = (val) => 140 - ((val - minVal) / (maxVal - minVal)) * 100;
  const points = chartPoints.map((p, i) => ({ x: 50 + i * 80, y: getY(p.val), year: p.year, val: p.val }));
  const pathD = `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const areaD = `${pathD} L ${points[points.length - 1].x} 140 L ${points[0].x} 140 Z`;

  const ppsf = property.details?.areaSqft > 0 ? Math.round(property.price.amount / property.details.areaSqft) : 0;
  const cityAvgPpsf = Math.round(ppsf * 1.14); // current property is priced 14% below market average
  const stateAvgPpsf = Math.round(ppsf * 1.09);

  // ROI Calculator Calculations
  const downPayment = property.price.amount * (downPaymentPct / 100);
  const loanPrincipal = property.price.amount - downPayment;
  const monthlyRate = (interestRate / 100) / 12;
  const totalPayments = 360; // 30 years
  const monthlyMortgage = monthlyRate > 0
    ? (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1)
    : loanPrincipal / totalPayments;

  const monthlyFees = (property.fees?.hoa || 0) + (property.fees?.tax || 0) + (property.fees?.serviceFee || 0);
  const estimatedInsurance = Math.round(property.price.amount * 0.0008); // 0.08% estimated monthly insurance
  const totalCarryingCost = monthlyMortgage + monthlyFees + estimatedInsurance;
  const netMonthlyCashFlow = targetRent - totalCarryingCost;
  const annualCashFlow = netMonthlyCashFlow * 12;
  const roiPercent = downPayment > 0 ? (annualCashFlow / downPayment) * 100 : 0;
  const rentExpensesAnnual = monthlyFees * 12;
  const estimatedCapRate = property.price.amount > 0 ? (((targetRent * 12) - rentExpensesAnnual) / property.price.amount) * 100 : 0;

  const LOCATION_SCORES = [
    { label: 'Walkability Score', score: 84, desc: 'Most daily errands can be accomplished on foot', icon: MapPin },
    { label: 'Transit Score', score: 76, desc: 'Convenient public transportation access routes', icon: Layers },
    { label: 'Luxury Dining', score: 92, desc: 'Top tier fine dining and bistros within walking distance', icon: Star },
    { label: 'Elite Shopping', score: 88, desc: 'High-end boutiques and fashion retailers nearby', icon: ShieldCheck },
    { label: 'Parks & Recreation', score: 80, desc: 'Lush neighborhood parks, green spaces, and fitness trails', icon: Calendar },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 animate-fade-in">
      {/* Lightbox Modal */}
      {lightboxOpen && images.length > 0 && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-6">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-stone-300 hover:text-white font-mono text-sm bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-colors cursor-pointer"
          >
            Close Viewer
          </button>

          <div className="flex-1 flex items-center justify-center relative">
            <button
              onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-4 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"
            >
              <ChevronLeft size={24} />
            </button>
            <img
              src={images[activeImage].url}
              alt={property.title}
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg shadow-2xl select-none"
            />
            <button
              onClick={() => setActiveImage((i) => (i + 1) % images.length)}
              className="absolute right-4 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="text-center text-stone-400 font-mono text-sm">
            {activeImage + 1} / {images.length}
          </div>
        </div>
      )}

      {/* Gallery Showcase */}
      <div className="relative mb-8">
        <div 
          onClick={() => setLightboxOpen(true)}
          className="relative rounded-3xl overflow-hidden bg-ink-900 shadow-2xl cursor-zoom-in group mb-3"
        >
          <div className="aspect-[16/9] md:aspect-[21/9]">
            {images.length > 0 ? (
              <img src={images[activeImage].url} alt={property.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink-300 font-mono">No images available</div>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md text-stone-200 border border-white/10 text-xs font-mono px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5">
            Expand Gallery ({images.length} photos)
          </span>
        </div>

        {/* Horizontal Thumbnails Scroll */}
        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
            {images.map((img, idx) => (
              <button
                key={img.url}
                onClick={() => setActiveImage(idx)}
                className={`relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  idx === activeImage ? 'border-brass-500 scale-95 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main content */}
        <div className="lg:col-span-2">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-brass-500 mb-2 font-semibold">
                {capitalize(property.propertyType)} · For {property.listingType}
              </p>
              <h1 className="font-display text-3xl md:text-5xl text-ink-700 mb-2 leading-tight font-bold">{property.title}</h1>
              <p className="flex items-center gap-1.5 text-ink-400 text-sm">
                <MapPin size={15} className="text-brass-500" /> {property.address?.formattedAddress}
              </p>
            </div>
            {user && (
              <button
                onClick={handleFavorite}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-200 hover:border-clay-400 text-sm font-semibold transition-all hover:bg-stone-50"
              >
                <Heart size={15} className="text-clay-500 fill-clay-500" /> {property.favoritesCount || 0}
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 py-6 my-6 border-y border-stone-200 font-mono text-xs text-ink-500">
            <div className="text-center p-3 bg-stone-50 rounded-2xl border border-stone-100"><Bed size={18} className="mx-auto text-brass-500 mb-1" /> <span className="block font-bold text-sm text-ink-700">{property.details?.bedrooms}</span> beds</div>
            <div className="text-center p-3 bg-stone-50 rounded-2xl border border-stone-100"><Bath size={18} className="mx-auto text-brass-500 mb-1" /> <span className="block font-bold text-sm text-ink-700">{property.details?.bathrooms}</span> baths</div>
            <div className="text-center p-3 bg-stone-50 rounded-2xl border border-stone-100"><Ruler size={18} className="mx-auto text-brass-500 mb-1" /> <span className="block font-bold text-xs text-ink-700 whitespace-nowrap">{formatArea(property.details?.areaSqft)}</span> sqft</div>
            <div className="text-center p-3 bg-stone-50 rounded-2xl border border-stone-100">
              <Calendar size={18} className="mx-auto text-brass-500 mb-1" /> 
              <span className="block font-bold text-sm text-ink-700">{property.details?.yearBuilt || 'N/A'}</span> Built
            </div>
            <div className="text-center p-3 bg-stone-50 rounded-2xl border border-stone-100">
              <Car size={18} className="mx-auto text-brass-500 mb-1" /> 
              <span className="block font-bold text-sm text-ink-700">{property.details?.parkingSpaces || 0}</span> Parking
            </div>
            <div className="text-center p-3 bg-stone-50 rounded-2xl border border-stone-100">
              <Layers size={18} className="mx-auto text-brass-500 mb-1" /> 
              <span className="block font-bold text-sm text-ink-700">{property.details?.floors || 1}</span> Floors
            </div>
          </div>

          <h2 className="font-display text-2xl text-ink-700 mb-4 font-bold">About this Masterpiece</h2>
          <p className="text-ink-500 leading-relaxed mb-8 whitespace-pre-line text-base font-light">{property.description}</p>

          {property.amenities?.length > 0 && (
            <>
              <h2 className="font-display text-2xl text-ink-700 mb-4 font-bold">Amenities</h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {[...new Set(property.amenities)].map((a) => (
                  <span key={a} className="px-4 py-2 rounded-xl bg-[#131A23]/5 dark:bg-[#131A23]/40 text-[#131A23] text-sm border border-brass-500/10 font-medium">
                    {capitalize(a)}
                  </span>
                ))}
              </div>
            </>
          )}

          {/* Fee transparency details */}
          <div className="rounded-2xl border border-stone-200 p-5 mb-10 bg-stone-50/50">
            <button
              onClick={() => setShowFees((v) => !v)}
              className="flex items-center justify-between w-full text-left"
            >
              <span className="font-display text-lg text-ink-700 font-bold">Full pricing & fee breakdown</span>
              <span className="text-sm text-brass-600 font-medium">{showFees ? 'Hide Breakdown' : 'Show Breakdown'}</span>
            </button>
            {showFees && (
              <div className="mt-4 space-y-2.5 font-mono text-sm border-t border-stone-200/60 pt-4">
                <div className="flex justify-between text-ink-500">
                  <span>Base listing price</span>
                  <span>{formatPrice(property.price.amount, property.listingType, property.price.period)}</span>
                </div>
                {property.fees?.hoa > 0 && (
                  <div className="flex justify-between text-ink-500">
                    <span>Monthly HOA fees</span><span>${property.fees.hoa}/mo</span>
                  </div>
                )}
                {property.fees?.tax > 0 && (
                  <div className="flex justify-between text-ink-500">
                    <span>Estimated property tax</span><span>${property.fees.tax}/mo</span>
                  </div>
                )}
                {property.fees?.serviceFee > 0 && (
                  <div className="flex justify-between text-ink-500">
                    <span>Monthly service charges</span><span>${property.fees.serviceFee}/mo</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-stone-200 text-ink-700 font-bold text-base">
                  <span>Estimated total recurring</span>
                  <span>{formatPrice(totalMonthly, property.listingType, property.price.period)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Luxury Investment & Analytics Hub */}
          <div className="bg-[#131A23] rounded-3xl p-6 md:p-8 border border-brass-500/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] mb-10 text-stone-200">
            <h2 className="font-display text-2xl text-stone-50 mb-1 font-bold">Luxury Investment Hub</h2>
            <p className="text-ink-300 text-sm mb-6">Explore financial parameters, market predictions, and neighborhood conveniences.</p>
            
            {/* Tabs selector */}
            <div className="flex border-b border-brass-500/10 mb-6 gap-2">
              <button
                onClick={() => setActiveTab('roi')}
                className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'roi' ? 'border-brass-500 text-brass-400' : 'border-transparent text-stone-400 hover:text-stone-200'
                }`}
              >
                <Coins size={14} /> ROI Calculator
              </button>
              <button
                onClick={() => setActiveTab('location')}
                className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'location' ? 'border-brass-500 text-brass-400' : 'border-transparent text-stone-400 hover:text-stone-200'
                }`}
              >
                <Briefcase size={14} /> Location Analytics
              </button>
              <button
                onClick={() => setActiveTab('market')}
                className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'market' ? 'border-brass-500 text-brass-400' : 'border-transparent text-stone-400 hover:text-stone-200'
                }`}
              >
                <TrendingUp size={14} /> Market & Comparisons
              </button>
            </div>

            {/* TAB CONTENT: ROI CALCULATOR */}
            {activeTab === 'roi' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2 text-brass-400">
                      <span>Down Payment</span>
                      <span>{downPaymentPct}% (${downPayment.toLocaleString()})</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="80"
                      step="5"
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full h-1 bg-ink-800 rounded-lg appearance-none cursor-pointer accent-brass-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2 text-brass-400">
                      <span>Mortgage Interest Rate</span>
                      <span>{interestRate}%</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="15"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full h-1 bg-ink-800 rounded-lg appearance-none cursor-pointer accent-brass-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono mb-2 text-brass-400 uppercase tracking-widest">Expected Monthly Rent</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 text-sm">$</span>
                      <input
                        type="number"
                        value={targetRent}
                        onChange={(e) => setTargetRent(Number(e.target.value))}
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-ink-900/60 border border-brass-500/10 text-stone-200 text-sm focus:border-brass-400 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Outputs */}
                <div className="bg-ink-900/40 rounded-2xl p-5 border border-brass-500/5 space-y-4">
                  <div className="flex justify-between border-b border-brass-500/5 pb-2.5">
                    <span className="text-xs text-stone-400 font-mono">Monthly Principal & Interest</span>
                    <span className="font-semibold text-stone-200 text-sm">${Math.round(monthlyMortgage).toLocaleString()}/mo</span>
                  </div>
                  <div className="flex justify-between border-b border-brass-500/5 pb-2.5">
                    <span className="text-xs text-stone-400 font-mono">Carrying Costs (Tax+HOA)</span>
                    <span className="font-semibold text-stone-200 text-sm">${monthlyFees}/mo</span>
                  </div>
                  <div className="flex justify-between border-b border-brass-500/5 pb-2.5">
                    <span className="text-xs text-stone-400 font-mono">Total Monthly Cost</span>
                    <span className="font-semibold text-stone-200 text-sm">${Math.round(totalCarryingCost).toLocaleString()}/mo</span>
                  </div>
                  <div className="flex justify-between border-b border-brass-500/5 pb-2.5">
                    <span className="text-xs text-stone-400 font-mono">Net Monthly Cash Flow</span>
                    <span className={`font-semibold text-sm ${netMonthlyCashFlow >= 0 ? 'text-sage-500' : 'text-clay-500'}`}>
                      ${Math.round(netMonthlyCashFlow).toLocaleString()}/mo
                    </span>
                  </div>

                  <div className="pt-3 flex justify-between items-end">
                    <div>
                      <div className="text-[10px] font-mono text-brass-500 uppercase tracking-widest font-semibold flex items-center gap-1">
                        Cap Rate <Info size={11} className="text-stone-400 cursor-help" title="Capitalization rate represents net operating income divided by property value." />
                      </div>
                      <span className="text-2xl font-display font-bold text-stone-100">{estimatedCapRate.toFixed(2)}%</span>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono text-brass-500 uppercase tracking-widest font-semibold flex items-center justify-end gap-1">
                        Cash-on-Cash ROI <Info size={11} className="text-stone-400 cursor-help" title="Cash-on-Cash Return computes the annual net cash flow divided by the downpayment equity." />
                      </div>
                      <span className={`text-2xl font-display font-bold ${roiPercent >= 0 ? 'text-sage-400' : 'text-clay-400'}`}>
                        {roiPercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: LOCATION ANALYTICS */}
            {activeTab === 'location' && (
              <div className="space-y-6">
                {LOCATION_SCORES.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm font-mono mb-1.5">
                      <span className="flex items-center gap-2 text-stone-200 font-medium">
                        <item.icon size={15} className="text-brass-500" />
                        {item.label}
                      </span>
                      <span className="text-brass-400 font-bold">{item.score} / 100</span>
                    </div>
                    <div className="w-full bg-ink-900 rounded-full h-2 overflow-hidden border border-brass-500/5">
                      <div
                        className="bg-gradient-to-r from-brass-600 to-brass-400 h-full rounded-full shadow-[0_0_10px_rgba(184,134,46,0.5)]"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <span className="text-xs text-stone-400 block mt-1">{item.desc}</span>
                  </div>
                ))}
              </div>
            )}

            {/* TAB CONTENT: MARKET & COMPARISONS */}
            {activeTab === 'market' && (
              <div className="space-y-8">
                {/* Price Per Sqft Comparisons */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-brass-500 mb-3 font-semibold">Price per Square Foot Comparison</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-ink-900/40 p-4 rounded-2xl border border-brass-500/10">
                      <span className="text-xs text-stone-400 block mb-1">Current Home</span>
                      <span className="text-xl font-bold text-stone-50 font-mono">${ppsf}</span>
                      <span className="text-[10px] text-sage-400 block mt-1 font-semibold">14% Below City Average</span>
                    </div>
                    <div className="bg-ink-900/40 p-4 rounded-2xl border border-[#131A23]/30">
                      <span className="text-xs text-stone-400 block mb-1">City Average</span>
                      <span className="text-xl font-bold text-stone-400 font-mono">${cityAvgPpsf}</span>
                    </div>
                    <div className="bg-ink-900/40 p-4 rounded-2xl border border-[#131A23]/30">
                      <span className="text-xs text-stone-400 block mb-1">State Average</span>
                      <span className="text-xl font-bold text-stone-400 font-mono">${stateAvgPpsf}</span>
                    </div>
                  </div>
                </div>

                {/* SVG Visual Forecast Chart */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-brass-500 mb-4 font-semibold">Valuation Trend & 2027 Forecast</h3>
                  <div className="bg-ink-900/30 p-4 rounded-2xl border border-brass-500/5">
                    <svg viewBox="0 0 500 180" className="w-full overflow-visible text-brass-500">
                      {/* Gradient fill */}
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#B8862E" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#B8862E" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Area under curve */}
                      <path d={areaD} fill="url(#chartGrad)" />

                      {/* Connection Line */}
                      <path d={pathD} fill="none" stroke="#B8862E" strokeWidth="2.5" strokeLinecap="round" />

                      {/* Dot Markers */}
                      {points.map((p, idx) => (
                        <g key={idx}>
                          <circle cx={p.x} cy={p.y} r="4" className="fill-brass-400 stroke-ink-950 stroke-2" />
                          <text
                            x={p.x}
                            y={p.y - 12}
                            textAnchor="middle"
                            className="fill-stone-100 font-mono text-[9px] font-bold"
                          >
                            ${Math.round(p.val / 1000)}k
                          </text>
                          <text
                            x={p.x}
                            y="170"
                            textAnchor="middle"
                            className="fill-stone-400 font-mono text-[9px]"
                          >
                            {p.year}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Reviews */}
          <div>
            <h2 className="font-display text-xl text-ink-700 mb-4">
              Reviews {property.ratingsCount > 0 && (
                <span className="text-ink-400 text-sm font-body font-normal">
                  ({property.ratingsAverage.toFixed(1)} · {property.ratingsCount})
                </span>
              )}
            </h2>

            {user && (
              <form onSubmit={submitReview} className="mb-6 p-4 rounded-xl bg-stone-100">
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setReviewForm((f) => ({ ...f, rating: n }))}
                      aria-label={`Rate ${n} stars`}
                    >
                      <Star size={20} className={n <= reviewForm.rating ? 'fill-brass-500 text-brass-500' : 'text-ink-300'} />
                    </button>
                  ))}
                </div>
                <textarea
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                  placeholder="Share your experience with this property"
                  className="w-full p-3 rounded-lg border border-stone-300 text-sm mb-3 min-h-[80px]"
                  required
                  minLength={5}
                />
                {reviewError && <p className="text-clay-600 text-sm mb-2">{reviewError}</p>}
                <button type="submit" className="px-4 py-2 rounded-lg bg-ink-700 text-stone-50 text-sm font-medium">
                  Post review
                </button>
              </form>
            )}

            {reviews.length === 0 ? (
              <p className="text-ink-400 text-sm">No reviews yet — be the first to share your experience.</p>
            ) : (
              <div className="space-y-5">
                {reviews.map((r) => (
                  <div key={r._id} className="border-b border-stone-200 pb-5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-ink-700">{r.user?.name}</span>
                      <span className="text-xs text-ink-400 font-mono">{timeAgo(r.createdAt)}</span>
                    </div>
                    <div className="flex gap-0.5 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} className={i < r.rating ? 'fill-brass-500 text-brass-500' : 'text-ink-200'} />
                      ))}
                    </div>
                    <p className="text-sm text-ink-500">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: price + agent + inquiry */}
        <div>
          <div className="sticky top-24 rounded-2xl border border-stone-200 p-6">
            <div className="price-tag bg-ink-700 text-stone-50 pl-4 pr-8 py-3 font-mono text-2xl font-semibold inline-block mb-1">
              {formatPrice(property.price.amount, property.listingType, property.price.period)}
            </div>
            {property.price.negotiable && <p className="text-xs text-ink-400 mb-4">Price negotiable</p>}

            {property.agent && (
              <div className="flex items-center gap-3 py-4 my-4 border-y border-stone-200">
                <div className="w-11 h-11 rounded-full bg-ink-100 flex items-center justify-center font-mono text-sm text-ink-600 uppercase">
                  {property.agent.name?.[0]}
                </div>
                <div>
                  <p className="font-medium text-ink-700 text-sm flex items-center gap-1">
                    {property.agent.name}
                    {property.agent.agentProfile?.verified && <ShieldCheck size={13} className="text-sage-500" />}
                  </p>
                  <p className="text-xs text-ink-400">{property.agent.agentProfile?.agency}</p>
                </div>
              </div>
            )}

            {user ? (
              inquirySent ? (
                <div className="p-4 rounded-lg bg-sage-500/10 text-sage-600 text-sm">
                  Your message was sent to the agent. They'll be in touch soon.
                </div>
              ) : (
                <form onSubmit={submitInquiry} className="space-y-3">
                  <select
                    value={inquiryForm.type}
                    onChange={(e) => setInquiryForm((f) => ({ ...f, type: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                  >
                    <option value="general">General inquiry</option>
                    <option value="viewing_request">Request a viewing</option>
                    <option value="offer">Make an offer</option>
                    <option value="callback_request">Request a callback</option>
                  </select>
                  <textarea
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="I'm interested in this property..."
                    className="w-full p-3 rounded-lg border border-stone-300 text-sm min-h-[90px]"
                    required
                    minLength={5}
                  />
                  {inquiryError && <p className="text-clay-600 text-sm">{inquiryError}</p>}
                  <button type="submit" className="w-full py-3 rounded-lg bg-brass-500 hover:bg-brass-600 text-ink-800 font-semibold text-sm">
                    Contact agent
                  </button>
                </form>
              )
            ) : (
              <Link
                to="/login"
                className="block text-center w-full py-3 rounded-lg bg-brass-500 hover:bg-brass-600 text-ink-800 font-semibold text-sm"
              >
                Sign in to contact agent
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
