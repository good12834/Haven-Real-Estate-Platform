export const formatPrice = (amount, listingType = 'sale', period = 'total') => {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

  if (listingType === 'rent' && period === 'month') return `${formatted}/mo`;
  if (listingType === 'rent' && period === 'year') return `${formatted}/yr`;
  return formatted;
};

export const formatArea = (sqft) => `${new Intl.NumberFormat('en-US').format(sqft)} sqft`;

export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  const intervals = [
    { label: 'yr', secs: 31536000 },
    { label: 'mo', secs: 2592000 },
    { label: 'day', secs: 86400 },
    { label: 'hr', secs: 3600 },
    { label: 'min', secs: 60 },
  ];
  for (const i of intervals) {
    const count = Math.floor(seconds / i.secs);
    if (count >= 1) return `${count}${i.label} ago`;
  }
  return 'just now';
};

export const capitalize = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ') : '');
