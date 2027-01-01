import type { Prisma } from "@prisma/client";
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

// Serialize requests and verification even when there is no existing row to lock.
async function lockEmail(tx: Prisma.TransactionClient, email: string) {
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${email}, 0))`;
}

export async function createOtpRecord(email: string): Promise<void> {
  const plainCode = generateOtp();
  const code = await hashOtp(plainCode);
  const record = await prisma.$transaction(async tx => {
    await lockEmail(tx, email);
    await tx.otpRecord.deleteMany({ where: { email } });
    return tx.otpRecord.create({
      data: { email, code, expiresAt: new Date(Date.now() + OTP_EXPIRY_MINUTES * 60_000) },
    });
  });

  // Keep network latency outside the transaction. A later resend owns a new ID.
  try {
    await sendOtpEmail(email, plainCode, record.id);
  } catch (error) {
    await prisma.otpRecord.deleteMany({ where: { id: record.id } });
    throw error;
  }
}

export async function verifyOtpCode(email: string, inputCode: string) {
  return prisma.$transaction(async tx => {
    await lockEmail(tx, email);
    const record = await tx.otpRecord.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" },
    });
    if (!record) {
      return { valid: false, reason: "No verification code found for this email. Please request a new one." } as const;
    }
    if (record.expiresAt <= new Date()) {
      await tx.otpRecord.deleteMany({ where: { email } });
      return { valid: false, reason: "Verification code has expired. Please request a new one." } as const;
    }
    if (!(await bcrypt.compare(inputCode, record.code))) {
      return { valid: false, reason: "Invalid verification code. Please check and try again." } as const;
    }

    // Also clear any older codes created before per-email locking was introduced.
    await tx.otpRecord.deleteMany({ where: { email } });
    const user = await tx.user.upsert({
      where: { email },
      create: { email, provider: "EMAIL", isVerified: true },
      update: { isVerified: true },
    });
    return { valid: true, user } as const;
  });
}
