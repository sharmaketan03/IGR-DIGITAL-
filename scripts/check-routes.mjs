import { SERVICE_ROUTES, getServiceUrl } from '../components/Data/serviceRoutes.js';
import { buildUrl } from '../lib/site-config.js';

console.log('SERVICE_ROUTES:');
for (const [key, val] of Object.entries(SERVICE_ROUTES)) {
  console.log(`${key} -> cleanUrl: ${val.cleanUrl}, helper: ${getServiceUrl(key)}, buildUrl: ${buildUrl(getServiceUrl(key))}`);
}

