// Quick script to check whether a private key's public key exists as an access key on a NEAR account.
// Usage: node scripts/check_key.js

const fs = require('fs');
require('dotenv').config({ path: './.env' });
if (!process.env.SENDER_PRIVATE_KEY || !process.env.SENDER_NEAR_ACCOUNT) {
  // fallback to .env.example if .env is not present
  if (fs.existsSync('./.env.example')) {
    require('dotenv').config({ path: './.env.example' });
  }
}

const privateKey = process.env.SENDER_PRIVATE_KEY;
const accountId = process.env.SENDER_NEAR_ACCOUNT;

if (!privateKey || !accountId) {
  console.error('Missing SENDER_PRIVATE_KEY or SENDER_NEAR_ACCOUNT in .env or .env.example');
  process.exit(1);
}

const { KeyPair } = require('@near-js/crypto');
const { JsonRpcProvider } = require('@near-js/providers');

async function main() {
  try {
    const kp = KeyPair.fromString(privateKey);
    const publicKey = kp.getPublicKey().toString();
    console.log('Derived public key from private key:', publicKey);

    // Choose network based on account; simple heuristic: testnet contains 'testnet'
    const rpcUrl = accountId.includes('testnet') ? 'https://rpc.testnet.near.org' : 'https://rpc.mainnet.near.org';
  const provider = new JsonRpcProvider({ url: rpcUrl });

  const res = await provider.query({ request_type: 'view_access_key_list', account_id: accountId, finality: 'final' });
    console.log(`Access keys for account ${accountId}:`);
    if (!res || !res.keys) {
      console.log(res);
      return;
    }
    res.keys.forEach(k => {
      console.log(` - ${k.public_key}  (perm: ${k.access_key ? JSON.stringify(k.access_key.permission) : '—'})`);
    });

    const exists = res.keys.some(k => k.public_key === publicKey);
    console.log('\nPublic key present on account?', exists ? 'YES' : 'NO');
    if (!exists) {
      console.log('If NO: add the public key as an access key to the account, or use a private key that matches an existing access key.');
    }
  } catch (err) {
    console.error('Error checking keys:', err);
    process.exit(1);
  }
}

main();
