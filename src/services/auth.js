'use strict';

const crypto = require('crypto');
const http = require('http');
const axios = require('axios');
const open = (...args) => import('open').then(m => m.default(...args));

const API_BASE = process.env.API_BASE_URL;
const CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const PORT = Number(process.env.OAUTH_PORT || 4000);

/* =========================
   PKCE HELPERS
========================= */
function base64url(buffer) {
  return buffer
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function generatePKCE() {
  const code_verifier = base64url(crypto.randomBytes(32));
  const code_challenge = base64url(
    crypto.createHash('sha256').update(code_verifier).digest()
  );

  return { code_verifier, code_challenge };
}

function generateState() {
  return crypto.randomBytes(16).toString('hex');
}

/* =========================
   LOGIN FLOW
========================= */
// async function login() {
//   const { code_verifier, code_challenge } = generatePKCE();
//   const state = generateState();

//   const redirect_uri = `http://localhost:${PORT}/auth/github/callback`;

//   if (!CLIENT_ID) {
//     throw new Error('Missing GITHUB_CLIENT_ID in env');
//   }

//   const authUrl =
//     `https://github.com/login/oauth/authorize` +
//     `?client_id=${CLIENT_ID}` +
//     `&redirect_uri=${encodeURIComponent(redirect_uri)}` +
//     `&scope=read:user user:email` +
//     `&state=${state}` +
//     `&code_challenge=${code_challenge}` +
//     `&code_challenge_method=S256`;

//   console.log('\nOpening browser for GitHub login...\n');

//   await open(authUrl);

//   return new Promise((resolve, reject) => {
//     const server = http.createServer(async (req, res) => {
//       try {
//         const url = new URL(req.url, `http://localhost:${PORT}`);

//         if (url.pathname !== '/auth/github/callback') return;

//         const code = url.searchParams.get('code');
//         const returnedState = url.searchParams.get('state');

//         if (!code) throw new Error('Missing code');

//         if (state !== returnedState) {
//           res.end('State mismatch');
//           return reject(new Error('State mismatch'));
//         }

//         const response = await axios.post(
//           `${API_BASE}/auth/github/callback`,
//           {
//             code,
//             code_verifier,
//             redirect_uri,
//           }
//         );

//         res.end('Login successful. You can close this tab.');
//         server.close();

//         resolve(response.data);
//       } catch (err) {
//         console.error('OAuth Error:', err.message);
//         res.end('Login failed');
//         server.close();
//         reject(err);
//       }
//     });

//     server.listen(PORT, () => {
//       console.log(`Listening on http://localhost:${PORT}/auth/github/callback`);
//     });
//   });
// }

async function login() {
  const { code_verifier, code_challenge } = generatePKCE();
  const state = generateState();

  const redirect_uri = `http://localhost:${PORT}/auth/github/callback`;

  const authUrl =
    `https://github.com/login/oauth/authorize` +
    `?client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(redirect_uri)}` +
    `&scope=read:user user:email` +
    `&state=${state}` +
    `&code_challenge=${code_challenge}` +
    `&code_challenge_method=S256`;

  console.log('\nOpening browser for GitHub login...\n');

  await open(authUrl);

  return {
    authUrl,
    state,
    code_verifier,
    redirect_uri,
    listen: () =>
      new Promise((resolve, reject) => {
        const server = http.createServer(async (req, res) => {
          try {
            const url = new URL(req.url, `http://localhost:${PORT}`);

            if (url.pathname !== '/auth/github/callback') return;

            const code = url.searchParams.get('code');
            const returnedState = url.searchParams.get('state');

            if (!code) throw new Error('Missing code');

            if (state !== returnedState) {
              res.end('State mismatch');
              return reject(new Error('State mismatch'));
            }

            const response = await axios.post(
              `${API_BASE}/auth/github/callback`,
              {
                code,
                code_verifier,
                redirect_uri,
              }
            );

            res.end('Login successful. You can close this tab.');

            server.close();
            resolve(response.data);
          } catch (err) {
            res.end('Login failed');
            server.close();
            reject(err);
          }
        });

        server.listen(PORT, () => {
          console.log(`Listening on http://localhost:${PORT}/auth/github/callback`);
        });
      }),
  };
}

module.exports = { login };