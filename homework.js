console.log('#57. JavaScript homework example file');

/*
 *
 * #1
 *
 * Технічне завдання для розробки функції "generateHash"
 *
 * Задача:
 * Розробити функцію, що використовує криптографічний алгоритм SHA-256 для генерації хешу з заданого рядка. Функція має бути реалізована так, щоб її можна було легко тестувати, забезпечувати точність та безпеку генерації хешу.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `input`: Рядок, який потрібно хешувати.
 *
 * 2. Вихідні дані:
 *  - Функція повертає хеш заданого рядка у форматі шістнадцяткового рядка.
 *
 * 3. Безпека:
 *  - Використання криптографічно стійкого алгоритму SHA-256.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи модулі ESM для легкої інтеграції та тестування.
 * - Функція має бути написана таким чином, щоб вона могла бути експортована та використана в інших частинах програми або тестових сценаріях.
 * - Забезпечення документації коду з описом параметрів, процесу роботи та прикладами використання.
 * - Підготовка функції для можливості легкого мокування та тестування за допомогою JEST.
 *
 */

/**
 * Generates SHA-256 hash from input string
 * @param {string} input - The string to hash
 * @returns {string} Hexadecimal string representation of the hash
 * @example
 * const hash = generateHash('Hello, World!');
 * console.log(hash); // Returns SHA-256 hash in hex format
 */
function generateHash(input) {
  const crypto = require('crypto');
  
  // Create SHA-256 hash instance
  const hash = crypto.createHash('sha256');
  
  // Update hash with input string
  hash.update(input);
  
  // Return hash as hexadecimal string
  return hash.digest('hex');
}

console.log(generateHash('Hello, World!'))

/*
 *
 * #2
 *
 * Технічне завдання для розробки функції "generatePasswordHash"
 *
 * Задача:
 * Розробити функцію, що використовує PBKDF2 алгоритм для генерації хешу паролю з використанням сілі. Функція повинна забезпечити високий рівень безпеки збережених паролів і бути легкою для тестування та інтеграції в більші системи.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `password`: Рядок пароля, який потрібно захешувати.
 *  - `salt`: Сіль, яка використовується для генерації хешу, має бути у форматі рядка.
 *  - `iterations`: Кількість ітерацій хешування (дефолтне значення 10000).
 *  - `keylen`: Довжина ключа у байтах (дефолтне значення 64).
 *  - `digest`: Алгоритм хешування (дефолтне значення 'sha512').
 *
 * 2. Вихідні дані:
 *  - Функція повертає хеш заданого пароля у форматі шістнадцяткового рядка.
 *
 * 3. Безпека:
 *  - Використання алгоритму PBKDF2 для забезпечення стійкості до атак брутфорсом і rainbow tables.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи модулі ESM для легкої інтеграції та тестування.
 * - Код має бути чистим, добре структурованим, з логічною структурою та зрозумілими назвами змінних та функцій.
 * - Підготовка функції для легкої інтеграції у тести, використовуючи JEST для мокування залежностей і перевірки поведінки функції.
 *
 */

/**
 * Generates password hash using PBKDF2 algorithm
 * @param {string} password - Password to hash
 * @param {string} salt - Salt value in string format
 * @param {number} iterations - Number of iterations (default: 10000)
 * @param {number} keylen - Key length in bytes (default: 64)
 * @param {string} digest - Hashing algorithm (default: 'sha512')
 * @returns {string} Hexadecimal string representation of the password hash
 * @example
 * const crypto = require('crypto');
 * const salt = crypto.randomBytes(16).toString('hex');
 * const hash = generatePasswordHash('myPassword123', salt);
 */
function generatePasswordHash(password, salt, iterations = 10000, keylen = 64, digest = 'sha512') {
  const crypto = require('crypto');
  
  // Generate hash using PBKDF2 synchronously
  const hash = crypto.pbkdf2Sync(password, salt, iterations, keylen, digest);
  
  // Return hash as hexadecimal string
  return hash.toString('hex');
}

// Застосування функції
// const crypto = require('crypto')
// const password = 'superSecret123'
// const salt = crypto.randomBytes(16).toString('hex')
// const hash = generatePasswordHash(password, salt)
// console.log('Salt:', salt)
// console.log('Hash:', hash)

/*
 *
 * #3
 *
 * Технічне завдання для розробки функції "verifyPassword"
 *
 * Задача:
 * Розробити функцію, яка перевіряє відповідність введеного пароля збереженому хешу, використовуючи алгоритм PBKDF2. Функція повинна підтверджувати або спростовувати відповідність на основі переданих параметрів солі, ітерацій, довжини ключа та алгоритму хешування.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `inputPassword`: Рядок, введений користувачем як пароль.
 *  - `storedHash`: Рядок, що містить збережений хеш паролю.
 *  - `salt`: Рядок, який представляє сіль, використану для генерації збереженого хешу.
 *  - `iterations`: Кількість ітерацій хешування (дефолтне значення 10000).
 *  - `keylen`: Довжина ключа у байтах (дефолтне значення 64).
 *  - `digest`: Алгоритм хешування (дефолтне значення 'sha512').
 *
 * 2. Результат:
 *  - Функція повертає булеве значення: `true`, якщо хеш введеного паролю співпадає з збереженим хешем; `false` — в інших випадках.
 *
 * 3. Безпека:
 *  - Використання надійних криптографічних методів для забезпечення захисту відомостей про паролі.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), зокрема модулів ECMAScript для імпорту та експорту функцій.
 * - Чистий, добре структурований код з логічною структурою та зрозумілими назвами змінних і функцій.
 * - Підготовка функції для легкої інтеграції у тести, використовуючи JEST для мокування залежностей і перевірки поведінки функції.
 *
 */

/**
 * Verifies if input password matches stored hash
 * @param {string} inputPassword - Password entered by user
 * @param {string} storedHash - Stored password hash
 * @param {string} salt - Salt used for hash generation
 * @param {number} iterations - Number of iterations (default: 10000)
 * @param {number} keylen - Key length in bytes (default: 64)
 * @param {string} digest - Hashing algorithm (default: 'sha512')
 * @returns {boolean} true if password matches, false otherwise
 * @example
 * const isValid = verifyPassword('userInput123', storedHash, salt);
 * console.log(isValid ? 'Password correct' : 'Password incorrect');
 */
function verifyPassword(
  inputPassword,
  storedHash,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = 'sha512',
) {
  const crypto = require('crypto');
  
  // Generate hash from input password using same parameters
  const inputHash = crypto.pbkdf2Sync(inputPassword, salt, iterations, keylen, digest);
  
  // Convert input hash to hexadecimal string
  const inputHashHex = inputHash.toString('hex');
  
  // Use timing-safe comparison to prevent timing attacks
  // Compare the two hashes
  return crypto.timingSafeEqual(
    Buffer.from(inputHashHex, 'hex'),
    Buffer.from(storedHash, 'hex')
  );
}

// Застосування функції
// const inputPassword = 'superSecret123'
// const isCorrect = verifyPassword(inputPassword, hash, salt)
// console.log(isCorrect ? 'Пароль вірний.' : 'Пароль невірний.')

export { generateHash, generatePasswordHash, verifyPassword };
