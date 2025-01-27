// Purpose: create a strong secure password for the staff members automatically

import crypto from "crypto";

/**
 * Generate a secure password
 * @param length - The length of the password (default is 8 characters)
 * @returns A secure password string
 */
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
