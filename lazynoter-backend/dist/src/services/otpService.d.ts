export declare function generateOtp(): string;
export declare function hashOtp(code: string): Promise<string>;
export declare function createOtpRecord(email: string): Promise<void>;
export declare function verifyOtpCode(email: string, inputCode: string): Promise<{
    valid: true;
} | {
    valid: false;
    reason: string;
}>;
//# sourceMappingURL=otpService.d.ts.map