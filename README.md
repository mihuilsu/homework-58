# JavaScript Cryptographic Functions - Homework #57

## Огляд (Overview)

Цей проект містить три криптографічні функції для роботи з хешуванням та паролями:

1. **generateHash** - Генерація SHA-256 хешу
2. **generatePasswordHash** - Генерація хешу паролю за допомогою PBKDF2
3. **verifyPassword** - Перевірка відповідності паролю збереженому хешу

## Встановлення (Installation)

```bash
# Для використання в Node.js проекті:
npm install

# Для тестування з JEST:
npm install --save-dev jest
```

## Використання (Usage)

### 1. generateHash - SHA-256 Hash Generation

Функція для створення SHA-256 хешу з рядка.

```javascript
import { generateHash } from './homework.js';

const input = 'Hello, World!';
const hash = generateHash(input);
console.log(hash);
// Output: dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f
```

**Параметри:**
- `input` (string) - Рядок для хешування

**Повертає:**
- (string) - Хеш у шістнадцятковому форматі (64 символи)

**Застосування:**
- Перевірка цілісності даних
- Генерація унікальних ідентифікаторів
- Checksum для файлів

---

### 2. generatePasswordHash - PBKDF2 Password Hashing

Функція для безпечного хешування паролів з використанням PBKDF2.

```javascript
import { generatePasswordHash } from './homework.js';
import crypto from 'crypto';

const password = 'superSecret123';
const salt = crypto.randomBytes(16).toString('hex');
const hash = generatePasswordHash(password, salt);

console.log('Salt:', salt);
console.log('Hash:', hash);
```

**Параметри:**
- `password` (string) - Пароль для хешування
- `salt` (string) - Сіль (випадковий рядок)
- `iterations` (number, опціонально) - Кількість ітерацій (за замовчуванням: 10000)
- `keylen` (number, опціонально) - Довжина ключа в байтах (за замовчуванням: 64)
- `digest` (string, опціонально) - Алгоритм хешування (за замовчуванням: 'sha512')

**Повертає:**
- (string) - Хеш паролю у шістнадцятковому форматі (128 символів при keylen=64)

**Важливо:**
- Завжди генеруйте унікальну сіль для кожного паролю
- Зберігайте сіль разом з хешем у базі даних
- Більша кількість ітерацій = більша безпека (але повільніше)

---

### 3. verifyPassword - Password Verification

Функція для перевірки відповідності введеного паролю збереженому хешу.

```javascript
import { verifyPassword } from './homework.js';

const inputPassword = 'superSecret123';
const storedHash = '4e94d728...'; // Хеш з бази даних
const salt = '24bb7595...';       // Сіль з бази даних

const isCorrect = verifyPassword(inputPassword, storedHash, salt);
console.log(isCorrect ? 'Пароль вірний ✓' : 'Пароль невірний ✗');
```

**Параметри:**
- `inputPassword` (string) - Введений користувачем пароль
- `storedHash` (string) - Збережений хеш з бази даних
- `salt` (string) - Сіль, використана при генерації хешу
- `iterations` (number, опціонально) - Має відповідати параметру при генерації (10000)
- `keylen` (number, опціонально) - Має відповідати параметру при генерації (64)
- `digest` (string, опціонально) - Має відповідати параметру при генерації ('sha512')

**Повертає:**
- (boolean) - `true` якщо пароль правильний, `false` якщо ні

---

## Повний приклад реєстрації та входу (Complete Example)

```javascript
import crypto from 'crypto';
import { generatePasswordHash, verifyPassword } from './homework.js';

// === РЕЄСТРАЦІЯ КОРИСТУВАЧА ===
function registerUser(username, password) {
  // Генерація унікальної солі
  const salt = crypto.randomBytes(16).toString('hex');
  
  // Генерація хешу паролю
  const passwordHash = generatePasswordHash(password, salt);
  
  // Збереження в базу даних
  const user = {
    username: username,
    passwordHash: passwordHash,
    salt: salt
  };
  
  // saveToDatabase(user);
  return user;
}

// === ВХІД КОРИСТУВАЧА ===
function loginUser(username, inputPassword, storedUser) {
  // Отримання даних користувача з бази
  // const storedUser = getFromDatabase(username);
  
  // Перевірка паролю
  const isValid = verifyPassword(
    inputPassword,
    storedUser.passwordHash,
    storedUser.salt
  );
  
  if (isValid) {
    console.log('✓ Вхід успішний!');
    return true;
  } else {
    console.log('✗ Невірний пароль!');
    return false;
  }
}

// Приклад використання
const user = registerUser('john_doe', 'MyP@ssw0rd!');
console.log('Користувач зареєстрований:', user.username);

// Спроба входу з правильним паролем
loginUser('john_doe', 'MyP@ssw0rd!', user);  // ✓ Вхід успішний!

// Спроба входу з неправильним паролем
loginUser('john_doe', 'WrongPassword', user);  // ✗ Невірний пароль!
```

---

## Безпека (Security)

### SHA-256 (generateHash)
- ✓ Криптографічно стійкий алгоритм
- ✓ Незворотнє перетворення
- ✗ НЕ підходить для паролів (відсутня сіль)
- ✓ Підходить для цілісності даних

### PBKDF2 (generatePasswordHash, verifyPassword)
- ✓ Спеціально розроблений для паролів
- ✓ Захист від rainbow table attacks (завдяки солі)
- ✓ Захист від brute force attacks (завдяки ітераціям)
- ✓ Timing-safe порівняння (захист від timing attacks)

### Рекомендації:
1. **Завжди використовуйте унікальну сіль** для кожного паролю
2. **Зберігайте сіль** разом з хешем у базі даних
3. **Не зберігайте паролі в plain text** ніколи!
4. **Використовуйте достатню кількість ітерацій** (мінімум 10000)
5. **Регулярно оновлюйте** параметри хешування при потребі

---

## Тестування (Testing)

### Запуск тестів
```bash
# Запуск всіх тестів
npm test

# Запуск конкретного тестового файлу
jest homework.test.js

# Запуск з покриттям коду
jest --coverage
```

### Приклад тестів

```javascript
import { generateHash, generatePasswordHash, verifyPassword } from './homework.js';

describe('generateHash', () => {
  test('should generate consistent hash', () => {
    const input = 'test';
    const hash1 = generateHash(input);
    const hash2 = generateHash(input);
    expect(hash1).toBe(hash2);
  });
});

describe('Password workflow', () => {
  test('should verify correct password', () => {
    const password = 'test123';
    const salt = 'randomSalt';
    const hash = generatePasswordHash(password, salt);
    const result = verifyPassword(password, hash, salt);
    expect(result).toBe(true);
  });
});
```

---

## Технічні деталі (Technical Details)

### SHA-256
- **Алгоритм:** Secure Hash Algorithm 256-bit
- **Вихід:** 256 біт = 32 байти = 64 hex символи
- **Швидкість:** Дуже швидкий
- **Використання:** crypto.createHash('sha256')

### PBKDF2
- **Алгоритм:** Password-Based Key Derivation Function 2
- **Стандарт:** RFC 2898
- **Вихід:** Залежить від keylen (64 байти = 128 hex символів за замовчуванням)
- **Швидкість:** Навмисно повільний (залежить від iterations)
- **Використання:** crypto.pbkdf2Sync()

### Параметри за замовчуванням

| Параметр | Значення | Опис |
|----------|----------|------|
| iterations | 10000 | Кількість ітерацій PBKDF2 |
| keylen | 64 | Довжина ключа в байтах |
| digest | sha512 | Алгоритм для PBKDF2 |

---

## Структура проекту (Project Structure)

```
├── homework.js          # Головний файл з функціями
├── homework.test.js     # JEST тести
├── test-homework.js     # Демонстраційні приклади
└── README.md           # Ця документація
```

---

## Файли в пакеті (Files Included)

1. **homework.js** - Реалізація всіх трьох функцій з повною документацією
2. **test-homework.js** - Демонстраційний файл з прикладами використання
3. **homework.test.js** - Повний набір JEST тестів
4. **README.md** - Ця документація

---

## Приклад виводу (Example Output)

```
=== Test 1: generateHash Function ===
Input: "Hello, World!"
SHA-256 Hash: dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f

=== Test 2: generatePasswordHash Function ===
Password: "superSecret123"
Salt: 24bb75959a6a73946c715247a68681d6
PBKDF2 Hash: 4e94d728edb710518e1ee2e12ff3f2ba6c43f8b25356a2df365c9ba6e65e1a58...

=== Test 3: verifyPassword Function ===
Testing password: "superSecret123"
Result: ✓ Пароль вірний

Testing password: "wrongPassword"
Result: ✗ Пароль невірний
```

---

## Часті питання (FAQ)

**Q: Чому не можна використовувати SHA-256 для паролів?**  
A: SHA-256 занадто швидкий і не використовує сіль, що робить його вразливим до rainbow table атак.

**Q: Скільки ітерацій PBKDF2 використовувати?**  
A: Мінімум 10,000. Більше = безпечніше, але повільніше. Зараз рекомендується 100,000+.

**Q: Де зберігати сіль?**  
A: Зберігайте сіль разом з хешем у базі даних. Сіль не є секретом, але має бути унікальною для кожного паролю.

**Q: Чи можна відновити пароль з хешу?**  
A: Ні, хешування - це незворотній процес. Тому важливо мати функцію скидання паролю.

---

## Корисні посилання (Useful Links)

- [Node.js Crypto Documentation](https://nodejs.org/api/crypto.html)
- [PBKDF2 RFC 2898](https://www.ietf.org/rfc/rfc2898.txt)
- [SHA-256 Wikipedia](https://en.wikipedia.org/wiki/SHA-2)
- [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

---

## Автор (Author)

Homework #57 - JavaScript Cryptographic Functions  
Created for educational purposes

---

## Ліцензія (License)

This code is provided for educational purposes.
