const PROVIDERS = {
  REALTOR: 'realtor',
  REDFIN: 'redfin',
  AIRBNB: 'airbnb',
  ZOOPLA: 'zoopla',
  RIGHTMOVE: 'rightmove',
  APARTMENTS: 'apartments',
};

const BASE_URL = 'https://{provider}.realtyapi.io';

class RealtyAPI {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }

  async _fetch(provider, endpoint, params = {}) {
    const url = new URL(`${BASE_URL.replace('{provider}', provider)}${endpoint}`);
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
    });

    const res = await fetch(url.toString(), {
      headers: { 'x-realtyapi-key': this.apiKey },
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`RealtyAPI ${res.status}: ${body}`);
    }

    return res.json();
  }

  searchByLocation(provider, location, opts = {}) {
    return this._fetch(provider, '/search/bylocation', { location, ...opts });
  }

  searchByCoordinates(provider, lat, lng, opts = {}) {
    return this._fetch(provider, '/search/bycoordinates', { lat, lng, ...opts });
  }

  propertyDetails(provider, propertyId) {
    return this._fetch(provider, '/detailsbyid', { property_id: propertyId });
  }

  autocomplete(provider, query) {
    return this._fetch(provider, '/autocomplete', { query });
  }

  marketOverview(provider, location) {
    return this._fetch(provider, '/overview', { location });
  }

  schools(provider, location) {
    return this._fetch(provider, '/schools', { location });
  }
}

RealtyAPI.PROVIDERS = PROVIDERS;

module.exports = RealtyAPI;
