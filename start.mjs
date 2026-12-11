console.log(`bothost_test_ok node=${process.version}`);
const timer = setInterval(() => console.log('bothost_test_alive'), 60000);
process.on('SIGTERM', () => { clearInterval(timer); process.exit(0); });
process.on('SIGINT', () => { clearInterval(timer); process.exit(0); });
