"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOtp = generateOtp;
exports.hashOtp = hashOtp;
exports.createOtpRecord = createOtpRecord;
exports.verifyOtpCode = verifyOtpCode;
const crypto_1 = __importDefault(require("crypto"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prismaClient_1 = __importDefault(require("../lib/prismaClient"));
const mailService_1 = require("./mailService");
const OTP_EXPIRY_MINUTES = 10;
const BCRYPT_ROUNDS = 10;
// ---------------------------------------------------------------------------
// generateOtp — Creates a cryptographically random 6-digit numeric string
// Uses crypto.randomInt for uniform distribution (no modulo bias)
// ---------------------------------------------------------------------------
function generateOtp() {
    const code = crypto_1.default.randomInt(100000, 999999);
    return code.toString();
}
// ---------------------------------------------------------------------------
// hashOtp — bcrypt hashes the plaintext OTP code
// ---------------------------------------------------------------------------
async function hashOtp(code) {
    return bcryptjs_1.default.hash(code, BCRYPT_ROUNDS);
}
// ---------------------------------------------------------------------------
// createOtpRecord — Full OTP lifecycle:
//   1. Generate a random 6-digit code
//   2. Delete any existing OTP records for this email (clean slate)
//   3. Hash and store the new record with a 10-minute expiry
//   4. Dispatch the plaintext code via email or stdout fallback
// ---------------------------------------------------------------------------
async function createOtpRecord(email) {
    const plainCode = generateOtp();
    const hashedCode = await hashOtp(plainCode);
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
    // Atomic cleanup — remove all previous OTPs for this email
    await prismaClient_1.default.otpRecord.deleteMany({ where: { email } });
    // Store the new hashed OTP
    await prismaClient_1.default.otpRecord.create({
        data: {
            email,
            code: hashedCode,
            expiresAt,
        },
    });
    // Send the plaintext code to the user
    await (0, mailService_1.sendOtpEmail)(email, plainCode);
}
// ---------------------------------------------------------------------------
// verifyOtpCode — Validates a submitted OTP against the stored record
//
// Returns: { valid: true } | { valid: false; reason: string }
// Automatically deletes the record after successful verification
// ---------------------------------------------------------------------------
async function verifyOtpCode(email, inputCode) {
    const record = await prismaClient_1.default.otpRecord.findFirst({
        where: { email },
        orderBy: { createdAt: "desc" }, // always check the most recent OTP
    });
    if (!record) {
        return { valid: false, reason: "No verification code found for this email. Please request a new one." };
    }
    // Check expiry before bcrypt to fail fast on cheap operation
    if (record.expiresAt < new Date()) {
        await prismaClient_1.default.otpRecord.delete({ where: { id: record.id } });
        return { valid: false, reason: "Verification code has expired. Please request a new one." };
    }
    const isMatch = await bcryptjs_1.default.compare(inputCode, record.code);
    if (!isMatch) {
        return { valid: false, reason: "Invalid verification code. Please check and try again." };
    }
    // Consume the OTP — one-time use
    await prismaClient_1.default.otpRecord.delete({ where: { id: record.id } });
    return { valid: true };
}
//# sourceMappingURL=otpService.js.map