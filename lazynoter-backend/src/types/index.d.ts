declare global {
  namespace Express {
    interface User {
      id: string;
      email?: string;
      isVerified?: boolean;
      provider?: string;
      name?: string | null;
      avatarUrl?: string | null;
    }
  }
}

export {};
