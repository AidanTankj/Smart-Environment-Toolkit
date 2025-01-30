// Purpose: create a strong secure password for the staff members automatically

import crypto from "crypto";

// Use a 32-byte encryption key (must be stored securely!)
const SECRET_KEY_HEX =
  process.env.SECRET_ENCRYPTION_KEY ||
  "6561d8e5a5edb8758341965b62a7c28ae870b97f26f4fdadd50be5b886212623";
const IV_LENGTH = 16; // AES-256 uses a 16-byte IV

const SECRET_KEY = Buffer.from(SECRET_KEY_HEX, "hex"); // Convert HEX to Buffer

export function generateSecurePassword(length: number = 8): string {
  // Define the character set
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=<>?";

  // Generate secure random bytes
  const randomBytes = crypto.randomBytes(length);

  // Convert each random byte to a character in the charset
  const passwordArray = Array.from(randomBytes).map(
    (byte) => charset[byte % charset.length],
  );

  // Join the array into a string and return it
  return passwordArray.join("");
}

export function encryptPassword(password: string): {
  encryptedData: string;
  iv: string;
} {
  const iv = crypto.randomBytes(IV_LENGTH); // Generate a new IV for each encryption
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from(SECRET_KEY),
    iv,
  );

  let encrypted = cipher.update(password, "utf-8", "hex");
  encrypted += cipher.final("hex");

  return { encryptedData: encrypted, iv: iv.toString("hex") };
}

export function decryptPassword(encryptedData: string, iv: string): string {
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    Buffer.from(SECRET_KEY),
    Buffer.from(iv, "hex"),
  );

  let decrypted = decipher.update(encryptedData, "hex", "utf-8");
  decrypted += decipher.final("utf-8");

  return decrypted;
}
