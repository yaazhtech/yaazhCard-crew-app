// Reads JWT claims on the client. The signature is NOT verified here:
// use these values for expiry and UI only. The backend must enforce access.
export type JwtClaims = {
  exp: number;
  sub: string;
  roles: string[];
};

const CLOCK_SKEW_SECONDS = 30;

// Returns null if the token is malformed or has no usable `exp`
export function decodeJwt(token: string): JwtClaims | null {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    // Decode as UTF-8 so non-English usernames stay intact
    const json = decodeURIComponent(
      Array.from(atob(padded), (c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''),
    );
    const data = JSON.parse(json);
    if (!Number.isFinite(data?.exp)) return null;

    return {
      exp: data.exp,
      sub: String(data.sub ?? ''),
      roles: Array.isArray(data.roles) ? data.roles : [],
    };
  } catch {
    return null;
  }
}

// Milliseconds until the token counts as expired (0 or less means expired)
export function msUntilExpiry(token: string): number {
  const claims = decodeJwt(token);
  return claims ? (claims.exp - CLOCK_SKEW_SECONDS) * 1000 - Date.now() : 0;
}

export const isTokenExpired = (token: string) => msUntilExpiry(token) <= 0;
