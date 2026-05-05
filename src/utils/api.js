'use strict';

const axios = require('axios');
const {
  getCredentials,
  saveCredentials,
  clearCredentials,
} = require('./storage');

const API = axios.create({
  baseURL: process.env.API_BASE_URL,
});

/* =========================
   REQUEST INTERCEPTOR
========================= */
API.interceptors.request.use(async (config) => {
  const creds = await getCredentials();

  if (creds?.access_token) {
    config.headers.Authorization = `Bearer ${creds.access_token}`;
  }

  config.headers['X-API-Version'] = '1';

  return config;
});

/* =========================
   RESPONSE INTERCEPTOR (AUTO REFRESH)
========================= */
API.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;

    // if already retried, fail
    if (original._retry) {
      await clearCredentials();
      return Promise.reject(err);
    }

    if (err.response?.status === 401) {
      try {
        original._retry = true;

        const creds = await getCredentials();

        if (!creds?.refresh_token) {
          throw new Error('No refresh token');
        }

        const refreshRes = await axios.post(
          `${process.env.API_BASE_URL}/auth/refresh`,
          {
            refresh_token: creds.refresh_token,
          }
        );

        const newCreds = {
          ...creds,
          access_token: refreshRes.data.access_token,
          refresh_token: refreshRes.data.refresh_token,
        };

        await saveCredentials(newCreds);

        // retry request with new token
        original.headers.Authorization = `Bearer ${newCreds.access_token}`;

        return API(original);
      } catch (refreshErr) {
        await clearCredentials();
        console.error('❌ Session expired. Please login again.');
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(err);
  }
);

module.exports = API;





// 'use strict';

// const axios = require('axios');
// const {
// getCredentials,
// saveCredentials,
// } = require('./storage');

// const API_BASE = process.env.API_BASE_URL;

// const api = axios.create({
// baseURL: API_BASE,
// });

// /* =========================
// ATTACH TOKEN
// ========================= */
// api.interceptors.request.use(async (config) => {
// const creds = await getCredentials();

// if (creds?.access_token) {
// config.headers.Authorization = `Bearer ${creds.access_token}`;
// }

// config.headers['x-api-version'] = '1';

// return config;
// });

// /* =========================
// AUTO REFRESH ON 401
// ========================= */
// api.interceptors.response.use(
// (res) => res,
// async (err) => {
// const original = err.config;

// if (err.response?.status === 401 && !original._retry) {
//   original._retry = true;

//   try {
//     const creds = await getCredentials();

//     const res = await axios.post(`${API_BASE}/auth/refresh`, {
//       refresh_token: creds.refresh_token,
//     });

//     const newCreds = {
//       ...creds,
//       access_token: res.data.access_token,
//       refresh_token: res.data.refresh_token,
//     };

//     await saveCredentials(newCreds);

//     original.headers.Authorization = `Bearer ${res.data.access_token}`;

//     return api(original);
//   } catch (refreshErr) {
//     console.log('... Session expired. Please login again.');
//     process.exit(1);
//   }
// }

// return Promise.reject(err);

// }
// );

// module.exports = api;




