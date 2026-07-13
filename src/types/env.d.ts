declare global {
  namespace NodeJS {
    interface ProcessEnv {
      MONGO_URI: string;
      JWT_SECRET: string;
      PORT?: string;
      JWT_ACCESS_EXPIRATION_MINUTES: number;
      JWT_REFRESH_EXPIRATION_DAYS: number;
    }
  }
}

export {};
