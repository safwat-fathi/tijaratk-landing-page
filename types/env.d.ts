declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production" | "test";
      NEXT_PUBLIC_SITE_URL?: string;
      NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN?: string;
      GOOGLE_SITE_VERIFICATION?: string;
      BREVO_API_KEY?: string;
      MAIL_FROM?: string;
      MAIL_TO?: string;
      TURNSTILE_SITE_KEY?: string;
      TURNSTILE_SECRET?: string;
      TURNSTILE_SECRET_KEY?: string;
      TURNSTILE_HOSTNAMES?: string;
    }
  }
}

export {};
