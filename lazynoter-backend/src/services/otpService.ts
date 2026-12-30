import crypto from "crypto";
import bcrypt from "bcryptjs";
import prisma from "../lib/prismaClient";
import { sendOtpEmail } from "./mailService";

const OTP_EXPIRY_MINUTES = 10;
const BCRYPT_ROUNDS = 10;

// ---------------------------------------------------------------------------
// generateOtp — Creates a cryptographically random 6-digit numeric string
// Uses crypto.randomInt for uniform distribution (no modulo bias)
// ---------------------------------------------------------------------------
export function generateOtp(): string {
  const code = crypto.randomInt(100000, 999999);
  return code.toString();
}

// ---------------------------------------------------------------------------
// hashOtp — bcrypt hashes the plaintext OTP code
// ---------------------------------------------------------------------------
export async function hashOtp(code: string): Promise<string> {
  return bcrypt.hash(code, BCRYPT_ROUNDS);
}

// ---------------------------------------------------------------------------
// createOtpRecord — Full OTP lifecycle:
//   1. Generate a random 6-digit code
//   2. Delete any existing OTP records for this email (clean slate)
//   3. Hash and store the new record with a 10-minute expiry
//   4. Dispatch the plaintext code via email
// ---------------------------------------------------------------------------
export async function createOtpRecord(email: string): Promise<void> {
  const plainCode = generateOtp();
  const hashedCode = await hashOtp(plainCode);

  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  // Atomic cleanup — remove all previous OTPs for this email
  await prisma.otpRecord.deleteMany({ where: { email } });

  // Store the new hashed OTP
  const record = await prisma.otpRecord.create({
    data: {
      email,
      code: hashedCode,
      expiresAt,
    },
  });

  // Send the plaintext code to the user
  try {
    await sendOtpEmail(email, plainCode);
  } catch (error) {
    await prisma.otpRecord.deleteMany({ where: { id: record.id } });
    throw error;
  }
}

// ---------------------------------------------------------------------------
// verifyOtpCode — Validates a submitted OTP against the stored record
//
// Returns: { valid: true } | { valid: false; reason: string }
// Automatically deletes the record after successful verification
// ---------------------------------------------------------------------------
export async function verifyOtpCode(
  email: string,
  inputCode: string
): Promise<{ valid: true } | { valid: false; reason: string }> {
  const record = await prisma.otpRecord.findFirst({
    where: { email },
    orderBy: { createdAt: "desc" }, // always check the most recent OTP
  });

  if (!record) {
    return { valid: false, reason: "No verification code found for this email. Please request a new one." };
  }

  // Check expiry before bcrypt to fail fast on cheap operation
  if (record.expiresAt < new Date()) {
    await prisma.otpRecord.delete({ where: { id: record.id } });
    return { valid: false, reason: "Verification code has expired. Please request a new one." };
  }

  const isMatch = await bcrypt.compare(inputCode, record.code);

  if (!isMatch) {
    return { valid: false, reason: "Invalid verification code. Please check and try again." };
  }

  // Consume the OTP — one-time use
  await prisma.otpRecord.delete({ where: { id: record.id } });

  return { valid: true };
}
