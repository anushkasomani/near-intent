// Wrapper to use the optional submit-tx-hash example with the example depositAddress
export * from './4-submit-tx-hash-OPTIONAL';

if (require.main === module) {
  // Replace these with the real tx hash and deposit address from your run
  const txHash = 'FeZnwjK17msNU2CGz18Tfm4cVhzu6g3tmnUucdaXsY7p';
  const depositAddress = require('./3-send-deposit').depositAddress;
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require('./4-submit-tx-hash-OPTIONAL').submitTxHash(txHash, depositAddress)
    .then(() => console.log('Submitted tx hash'))
    .catch(console.error);
}
