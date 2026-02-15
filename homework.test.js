/**
 * JEST Test Suite for Cryptographic Functions
 * 
 * To run these tests:
 * 1. Install JEST: npm install --save-dev jest
 * 2. Run tests: npm test or jest homework.test.js
 */

// Import functions to test
import { generateHash, generatePasswordHash, verifyPassword } from './homework.js';
import crypto from 'crypto';

describe('generateHash', () => {
  test('should generate SHA-256 hash for a given string', () => {
    const input = 'Hello, World!';
    const expectedHash = 'dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f';
    
    const result = generateHash(input);
    
    expect(result).toBe(expectedHash);
  });

  test('should return hexadecimal string', () => {
    const input = 'test';
    const result = generateHash(input);
    
    // Check if result is hexadecimal (only contains 0-9, a-f)
    expect(result).toMatch(/^[a-f0-9]+$/);
  });

  test('should return 64 character string for SHA-256', () => {
    const input = 'any string';
    const result = generateHash(input);
    
    // SHA-256 produces 256 bits = 32 bytes = 64 hex characters
    expect(result).toHaveLength(64);
  });

  test('should return different hashes for different inputs', () => {
    const input1 = 'password1';
    const input2 = 'password2';
    
    const hash1 = generateHash(input1);
    const hash2 = generateHash(input2);
    
    expect(hash1).not.toBe(hash2);
  });

  test('should return same hash for same input', () => {
    const input = 'consistent';
    
    const hash1 = generateHash(input);
    const hash2 = generateHash(input);
    
    expect(hash1).toBe(hash2);
  });

  test('should handle empty string', () => {
    const input = '';
    const result = generateHash(input);
    
    expect(result).toBeDefined();
    expect(result).toHaveLength(64);
  });
});

describe('generatePasswordHash', () => {
  test('should generate PBKDF2 hash with default parameters', () => {
    const password = 'testPassword123';
    const salt = '1234567890abcdef';
    
    const result = generatePasswordHash(password, salt);
    
    expect(result).toBeDefined();
    expect(typeof result).toBe('string');
    expect(result).toMatch(/^[a-f0-9]+$/);
  });

  test('should return 128 character string with default keylen (64 bytes)', () => {
    const password = 'test';
    const salt = 'salt';
    
    const result = generatePasswordHash(password, salt);
    
    // 64 bytes = 128 hex characters
    expect(result).toHaveLength(128);
  });

  test('should return different hashes for different salts', () => {
    const password = 'samePassword';
    const salt1 = 'salt1';
    const salt2 = 'salt2';
    
    const hash1 = generatePasswordHash(password, salt1);
    const hash2 = generatePasswordHash(password, salt2);
    
    expect(hash1).not.toBe(hash2);
  });

  test('should return same hash for same password and salt', () => {
    const password = 'consistent';
    const salt = 'consistentSalt';
    
    const hash1 = generatePasswordHash(password, salt);
    const hash2 = generatePasswordHash(password, salt);
    
    expect(hash1).toBe(hash2);
  });

  test('should respect custom iterations parameter', () => {
    const password = 'test';
    const salt = 'salt';
    
    // Different iterations should produce different hashes
    const hash1 = generatePasswordHash(password, salt, 1000);
    const hash2 = generatePasswordHash(password, salt, 5000);
    
    expect(hash1).not.toBe(hash2);
  });

  test('should respect custom keylen parameter', () => {
    const password = 'test';
    const salt = 'salt';
    
    const hash32 = generatePasswordHash(password, salt, 10000, 32);
    const hash64 = generatePasswordHash(password, salt, 10000, 64);
    
    // 32 bytes = 64 hex chars, 64 bytes = 128 hex chars
    expect(hash32).toHaveLength(64);
    expect(hash64).toHaveLength(128);
  });

  test('should respect custom digest parameter', () => {
    const password = 'test';
    const salt = 'salt';
    
    const hashSha512 = generatePasswordHash(password, salt, 10000, 64, 'sha512');
    const hashSha256 = generatePasswordHash(password, salt, 10000, 64, 'sha256');
    
    expect(hashSha512).not.toBe(hashSha256);
  });
});

describe('verifyPassword', () => {
  test('should return true for correct password', () => {
    const password = 'correctPassword';
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = generatePasswordHash(password, salt);
    
    const result = verifyPassword(password, hash, salt);
    
    expect(result).toBe(true);
  });

  test('should return false for incorrect password', () => {
    const correctPassword = 'correctPassword';
    const incorrectPassword = 'wrongPassword';
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = generatePasswordHash(correctPassword, salt);
    
    const result = verifyPassword(incorrectPassword, hash, salt);
    
    expect(result).toBe(false);
  });

  test('should work with custom parameters', () => {
    const password = 'testPassword';
    const salt = 'testSalt';
    const iterations = 5000;
    const keylen = 32;
    const digest = 'sha256';
    
    const hash = generatePasswordHash(password, salt, iterations, keylen, digest);
    const result = verifyPassword(password, hash, salt, iterations, keylen, digest);
    
    expect(result).toBe(true);
  });

  test('should fail if parameters do not match', () => {
    const password = 'testPassword';
    const salt = 'testSalt';
    
    // Create hash with 10000 iterations
    const hash = generatePasswordHash(password, salt, 10000);
    
    // Try to verify with 5000 iterations (different parameters)
    const result = verifyPassword(password, hash, salt, 5000);
    
    expect(result).toBe(false);
  });

  test('should handle case sensitivity', () => {
    const password = 'Password123';
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = generatePasswordHash(password, salt);
    
    const resultCorrectCase = verifyPassword('Password123', hash, salt);
    const resultWrongCase = verifyPassword('password123', hash, salt);
    
    expect(resultCorrectCase).toBe(true);
    expect(resultWrongCase).toBe(false);
  });

  test('should fail with incorrect salt', () => {
    const password = 'testPassword';
    const correctSalt = 'correctSalt';
    const incorrectSalt = 'wrongSalt';
    
    const hash = generatePasswordHash(password, correctSalt);
    const result = verifyPassword(password, hash, incorrectSalt);
    
    expect(result).toBe(false);
  });
});

describe('Integration Tests', () => {
  test('complete password workflow', () => {
    // 1. User registration: create hash
    const userPassword = 'mySecurePassword123!';
    const salt = crypto.randomBytes(16).toString('hex');
    const storedHash = generatePasswordHash(userPassword, salt);
    
    // Store salt and storedHash in database...
    
    // 2. User login: verify password
    const loginPassword = 'mySecurePassword123!';
    const isAuthenticated = verifyPassword(loginPassword, storedHash, salt);
    
    expect(isAuthenticated).toBe(true);
  });

  test('failed login attempt', () => {
    const userPassword = 'mySecurePassword123!';
    const salt = crypto.randomBytes(16).toString('hex');
    const storedHash = generatePasswordHash(userPassword, salt);
    
    const wrongPassword = 'wrongPassword';
    const isAuthenticated = verifyPassword(wrongPassword, storedHash, salt);
    
    expect(isAuthenticated).toBe(false);
  });
});

// Mock tests example
describe('Mocking crypto module', () => {
  test('should use crypto.createHash', () => {
    const cryptoSpy = jest.spyOn(crypto, 'createHash');
    
    generateHash('test');
    
    expect(cryptoSpy).toHaveBeenCalledWith('sha256');
    
    cryptoSpy.mockRestore();
  });

  test('should use crypto.pbkdf2Sync', () => {
    const cryptoSpy = jest.spyOn(crypto, 'pbkdf2Sync');
    
    generatePasswordHash('password', 'salt');
    
    expect(cryptoSpy).toHaveBeenCalled();
    expect(cryptoSpy).toHaveBeenCalledWith(
      'password',
      'salt',
      10000,
      64,
      'sha512'
    );
    
    cryptoSpy.mockRestore();
  });
});
