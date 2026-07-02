export const API_BASE_URL = typeof window !== 'undefined' && window.location.hostname === 'localhost'
  ? 'http://localhost:8080'
  : process.env.NEXT_PUBLIC_API_URL || 'https://lazynoter-backend.onrender.com';
