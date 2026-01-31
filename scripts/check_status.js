// Small script to check execution status for the example depositAddress
require('dotenv').config({ path: './.env' });
if (!process.env.SENDER_NEAR_ACCOUNT) {
  // fallback to .env.example
  require('dotenv').config({ path: './.env.example' });
}

const { OneClickService, OpenAPI } = require('@defuse-protocol/one-click-sdk-typescript');

OpenAPI.BASE = 'https://1click.chaindefuser.com';
if (process.env.ONE_CLICK_JWT) OpenAPI.TOKEN = process.env.ONE_CLICK_JWT;

const depositAddress = '84e2dc2b3a7d866c6e8fead3dfd296bc9e6abcf8eeec295e8c29b099bf21fbc7';

(async () => {
  try {
    console.log('Querying status for depositAddress:', depositAddress);
    const resp = await OneClickService.getExecutionStatus(depositAddress);
    console.log('Status response:', JSON.stringify(resp, null, 2));
  } catch (err) {
    console.error('Error fetching status:', err);
  }
})();
