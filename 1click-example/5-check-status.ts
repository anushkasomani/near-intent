// Wrapper to load the optional check-status example which is named with -OPTIONAL in this repo.
// This keeps the package.json scripts working without renaming the original file.
export * from './5-check-status-OPTIONAL';

// Run when executed directly
if (require.main === module) {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require('./5-check-status-OPTIONAL');
}
