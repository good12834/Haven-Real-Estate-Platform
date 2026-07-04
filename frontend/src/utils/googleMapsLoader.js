import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

let isInitialized = false;
let initPromise = null;

export function loadGoogleMaps() {
  if (isInitialized) {
    return Promise.resolve(window.google);
  }

  if (initPromise) {
    return initPromise;
  }

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    throw new Error('VITE_GOOGLE_MAPS_API_KEY is not defined');
  }

  initPromise = new Promise((resolve, reject) => {
    setOptions({ key: apiKey, v: 'weekly' });
    
    importLibrary('maps')
      .then(() => {
        isInitialized = true;
        resolve(window.google);
      })
      .catch((err) => {
        initPromise = null;
        reject(err);
      });
  });

  return initPromise;
}

export function resetGoogleMapsLoader() {
  isInitialized = false;
  initPromise = null;
}