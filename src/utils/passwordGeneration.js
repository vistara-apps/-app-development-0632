// Cryptographically secure password generation utilities

const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz', 
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
  ambiguous: 'il1Lo0O',
};

// Pronounceable patterns for readable passwords
const PRONOUNCEABLE_PATTERNS = [
  'CVC', 'CVCV', 'CVCCVC', 'CVCVCV', 'CVVCV', 'CCVC', 'CVCVC'
];

const CONSONANTS = 'bcdfghjklmnpqrstvwxyz';
const VOWELS = 'aeiou';

/**
 * Generate cryptographically secure random bytes
 */
function getSecureRandomBytes(length) {
  const array = new Uint8Array(length);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(array);
  } else {
    // Fallback for older browsers
    for (let i = 0; i < length; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
  }
  return array;
}

/**
 * Generate secure random integer within range
 */
function getSecureRandomInt(min, max) {
  const range = max - min;
  const randomBytes = getSecureRandomBytes(4);
  const randomValue = (randomBytes[0] << 24) | (randomBytes[1] << 16) | (randomBytes[2] << 8) | randomBytes[3];
  return min + (Math.abs(randomValue) % range);
}

/**
 * Shuffle array using Fisher-Yates algorithm with secure random
 */
function secureshuffle(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(0, i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Build character set based on options
 */
function buildCharacterSet(options) {
  let charset = '';
  
  if (options.includeUppercase) charset += CHAR_SETS.uppercase;
  if (options.includeLowercase) charset += CHAR_SETS.lowercase;
  if (options.includeNumbers) charset += CHAR_SETS.numbers;
  if (options.includeSymbols) charset += CHAR_SETS.symbols;
  
  if (options.customChars) {
    charset += options.customChars;
  }
  
  // Remove ambiguous characters if requested
  if (options.excludeAmbiguous) {
    for (const char of CHAR_SETS.ambiguous) {
      charset = charset.replace(new RegExp(char, 'g'), '');
    }
  }
  
  // Remove duplicates
  charset = [...new Set(charset)].join('');
  
  return charset;
}

/**
 * Generate pronounceable password
 */
function generatePronounceablePassword(length) {
  if (length < 4) return generateRandomPassword({ length, includeLowercase: true });
  
  let password = '';
  const pattern = PRONOUNCEABLE_PATTERNS[getSecureRandomInt(0, PRONOUNCEABLE_PATTERNS.length)];
  
  while (password.length < length) {
    for (const char of pattern) {
      if (password.length >= length) break;
      
      if (char === 'C') {
        password += CONSONANTS[getSecureRandomInt(0, CONSONANTS.length)];
      } else if (char === 'V') {
        password += VOWELS[getSecureRandomInt(0, VOWELS.length)];
      }
    }
  }
  
  return password.slice(0, length);
}

/**
 * Generate random password based on character set
 */
function generateRandomPassword(options) {
  const charset = buildCharacterSet(options);
  
  if (!charset) {
    throw new Error('No character types selected');
  }
  
  let password = '';
  
  // Ensure at least one character from each selected type
  const requiredChars = [];
  if (options.includeUppercase) {
    requiredChars.push(CHAR_SETS.uppercase[getSecureRandomInt(0, CHAR_SETS.uppercase.length)]);
  }
  if (options.includeLowercase) {
    requiredChars.push(CHAR_SETS.lowercase[getSecureRandomInt(0, CHAR_SETS.lowercase.length)]);
  }
  if (options.includeNumbers) {
    requiredChars.push(CHAR_SETS.numbers[getSecureRandomInt(0, CHAR_SETS.numbers.length)]);
  }
  if (options.includeSymbols) {
    requiredChars.push(CHAR_SETS.symbols[getSecureRandomInt(0, CHAR_SETS.symbols.length)]);
  }
  
  // Generate remaining characters
  const remainingLength = options.length - requiredChars.length;
  for (let i = 0; i < remainingLength; i++) {
    password += charset[getSecureRandomInt(0, charset.length)];
  }
  
  // Add required characters
  password += requiredChars.join('');
  
  // Shuffle the password to randomize positions
  return secureshuffle([...password]).join('');
}

/**
 * Main password generation function
 */
export function generatePassword(options) {
  const defaultOptions = {
    length: 12,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: false,
    excludeAmbiguous: false,
    pronounceable: false,
    customChars: ''
  };
  
  const config = { ...defaultOptions, ...options };
  
  if (config.length < 1) {
    throw new Error('Password length must be at least 1');
  }
  
  if (config.length > 256) {
    throw new Error('Password length cannot exceed 256 characters');
  }
  
  if (config.pronounceable) {
    return generatePronounceablePassword(config.length);
  }
  
  return generateRandomPassword(config);
}

/**
 * Calculate password entropy
 */
export function calculateEntropy(password, charset) {
  if (!password || !charset) return 0;
  return Math.log2(charset.length) * password.length;
}

/**
 * Estimate password strength
 */
export function estimatePasswordStrength(password) {
  if (!password) {
    return { score: 0, label: 'weak', entropy: 0 };
  }
  
  let charset = '';
  if (/[a-z]/.test(password)) charset += CHAR_SETS.lowercase;
  if (/[A-Z]/.test(password)) charset += CHAR_SETS.uppercase;
  if (/[0-9]/.test(password)) charset += CHAR_SETS.numbers;
  if (/[^a-zA-Z0-9]/.test(password)) charset += CHAR_SETS.symbols;
  
  const entropy = calculateEntropy(password, charset);
  
  let score = 0;
  let label = 'weak';
  
  // Length scoring
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  
  // Character variety scoring
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;
  
  // Entropy-based scoring
  if (entropy >= 60) score += 2;
  else if (entropy >= 40) score += 1;
  
  // Pattern penalties
  if (/(.)\1{2,}/.test(password)) score -= 1; // Repeated characters
  if (/123|abc|qwe/i.test(password)) score -= 1; // Sequential patterns
  
  // Determine label
  if (score >= 7) label = 'strong';
  else if (score >= 4) label = 'medium';
  else label = 'weak';
  
  return {
    score: Math.max(0, Math.min(10, score)),
    label,
    entropy: Math.round(entropy * 100) / 100
  };
}