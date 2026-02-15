const crypto = require('crypto');

// Import the functions (in actual use, you would import from the homework.js file)
// For demonstration, we'll define them here

function generateHash(input) {
  const crypto = require('crypto');
  const hash = crypto.createHash('sha256');
  hash.update(input);
  return hash.digest('hex');
}

function generatePasswordHash(password, salt, iterations = 10000, keylen = 64, digest = 'sha512') {
  const crypto = require('crypto');
  const hash = crypto.pbkdf2Sync(password, salt, iterations, keylen, digest);
  return hash.toString('hex');
}

function verifyPassword(
  inputPassword,
  storedHash,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = 'sha512',
) {
  const crypto = require('crypto');
  const inputHash = crypto.pbkdf2Sync(inputPassword, salt, iterations, keylen, digest);
  const inputHashHex = inputHash.toString('hex');
  return crypto.timingSafeEqual(
    Buffer.from(inputHashHex, 'hex'),
    Buffer.from(storedHash, 'hex')
  );
}

console.log('=== Test 1: generateHash Function ===');
const testString = 'Hello, World!';
const hash = generateHash(testString);
console.log(`Input: "${testString}"`);
console.log(`SHA-256 Hash: ${hash}`);
console.log();

console.log('=== Test 2: generatePasswordHash Function ===');
const password = 'superSecret123';
const salt = crypto.randomBytes(16).toString('hex');
const passwordHash = generatePasswordHash(password, salt);
console.log(`Password: "${password}"`);
console.log(`Salt: ${salt}`);
console.log(`PBKDF2 Hash: ${passwordHash}`);
console.log();

console.log('=== Test 3: verifyPassword Function ===');
// Test with correct password
const correctPassword = 'superSecret123';
const isCorrect = verifyPassword(correctPassword, passwordHash, salt);
console.log(`Testing password: "${correctPassword}"`);
console.log(`Result: ${isCorrect ? '✓ Пароль вірний' : '✗ Пароль невірний'}`);
console.log();

// Test with incorrect password
const incorrectPassword = 'wrongPassword';
const isIncorrect = verifyPassword(incorrectPassword, passwordHash, salt);
console.log(`Testing password: "${incorrectPassword}"`);
console.log(`Result: ${isIncorrect ? '✓ Пароль вірний' : '✗ Пароль невірний'}`);
console.log();

console.log('=== Test 4: Different Salts Produce Different Hashes ===');
const password2 = 'samePassword123';
const salt1 = crypto.randomBytes(16).toString('hex');
const salt2 = crypto.randomBytes(16).toString('hex');
const hash1 = generatePasswordHash(password2, salt1);
const hash2 = generatePasswordHash(password2, salt2);
console.log(`Same password with different salts:`);
console.log(`Hash 1: ${hash1.substring(0, 32)}...`);
console.log(`Hash 2: ${hash2.substring(0, 32)}...`);
console.log(`Are they different? ${hash1 !== hash2 ? 'Yes ✓' : 'No ✗'}`);
console.log();

console.log('=== Test 5: Custom Parameters ===');
const customHash = generatePasswordHash(password, salt, 5000, 32, 'sha256');
console.log(`Hash with custom params (5000 iterations, 32 bytes, sha256):`);
console.log(`${customHash}`);
console.log(`Length: ${customHash.length} characters (32 bytes = 64 hex chars)`);
