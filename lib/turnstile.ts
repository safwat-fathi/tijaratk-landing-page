/* eslint-disable no-console */

export type TurnstileVerifyResult = {
  success: boolean;
  action?: string;
  hostname?: string;
  errorCodes?: string[];
};

export interface VerifyTurnstileOptions {
  expectedAction?: string;
  expectedHostnames?: string[] | Set<string>;
}

function resolveAllowedHostnames(
  options: VerifyTurnstileOptions,
): Set<string> | undefined {
  if (options.expectedHostnames instanceof Set) {
    return options.expectedHostnames;
  }
  if (Array.isArray(options.expectedHostnames)) {
    return new Set(options.expectedHostnames);
  }
  if (process.env.TURNSTILE_HOSTNAMES) {
    return new Set(
      process.env.TURNSTILE_HOSTNAMES.split(",")
        .map((h) => h.trim())
        .filter(Boolean),
    );
  }
  return undefined;
}

type SiteverifyResponse = {
  success?: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

function validateVerifiedPayload(
  data: SiteverifyResponse,
  options: VerifyTurnstileOptions,
): TurnstileVerifyResult {
  if (!data.success) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "Turnstile verification failed by Cloudflare:",
        data["error-codes"],
      );
    }
    return {
      success: false,
      errorCodes: data["error-codes"] ?? ["invalid-input-response"],
    };
  }

  if (process.env.NODE_ENV !== "test") {
    console.log("Turnstile siteverify verified successfully:", {
      action: data.action,
      hostname: data.hostname,
    });
  }

  if (
    options.expectedAction &&
    data.action &&
    data.action !== options.expectedAction
  ) {
    return {
      success: false,
      action: data.action,
      errorCodes: ["action-mismatch"],
    };
  }

  const hostnames = resolveAllowedHostnames(options);
  if (
    hostnames &&
    hostnames.size > 0 &&
    data.hostname &&
    !hostnames.has(data.hostname)
  ) {
    return {
      success: false,
      hostname: data.hostname,
      errorCodes: ["hostname-mismatch"],
    };
  }

  return {
    success: true,
    action: data.action,
    hostname: data.hostname,
  };
}

/**
 * Verifies a Cloudflare Turnstile token via Cloudflare's canonical siteverify endpoint.
 *
 * If `secretKey` is not provided (or TURNSTILE_SECRET / TURNSTILE_SECRET_KEY is empty in dev/test),
 * verification is skipped and returns success to facilitate local development.
 */
export async function verifyTurnstile(
  token: unknown,
  remoteip?: string,
  secretKey: string | undefined = process.env.TURNSTILE_SECRET ??
    process.env.TURNSTILE_SECRET_KEY,
  options: VerifyTurnstileOptions = {},
): Promise<TurnstileVerifyResult> {
  if (!secretKey) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "TURNSTILE_SECRET is not set; skipping Turnstile verification.",
      );
    }
    return { success: true };
  }

  if (typeof token !== "string" || !token.trim() || token.length > 2048) {
    return { success: false, errorCodes: ["missing-input-response"] };
  }

  try {
    const params = new URLSearchParams({
      secret: secretKey,
      response: token.trim(),
      ...(remoteip ? { remoteip } : {}),
    });

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params,
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!res.ok) {
      console.error(`Turnstile siteverify HTTP error: ${res.status}`);
      return { success: false, errorCodes: [`http-${res.status}`] };
    }

    const data = (await res.json()) as SiteverifyResponse;
    return validateVerifiedPayload(data, options);
  } catch (err) {
    console.error("Turnstile siteverify error:", (err as Error).message);
    return { success: false, errorCodes: ["network-error"] };
  }
}
