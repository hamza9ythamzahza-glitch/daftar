import { mergeEntries, type Entries } from "./merge.ts";

/** Last account whose progress lives on this device (survives sign-out). */
export const LAST_USER_KEY = "daftar-cloud-user-v1";

export type SignInMode = "merge" | "replace-remote";

/**
 * Merge local progress into the account only when it is anonymous (never
 * signed in on this device) or belongs to the same user. A different account
 * must not inherit the previous account's local progress.
 */
export function signInStrategy(
  lastUserId: string | null | undefined,
  incomingUserId: string,
): SignInMode {
  if (!lastUserId || lastUserId === incomingUserId) return "merge";
  return "replace-remote";
}

export function progressAfterSignIn(args: {
  lastUserId: string | null | undefined;
  incomingUserId: string;
  local: Entries;
  remote: Entries;
}): Entries {
  if (signInStrategy(args.lastUserId, args.incomingUserId) === "merge") {
    return mergeEntries(args.local, args.remote);
  }
  return args.remote;
}

export function readLastUserId(): string | null {
  try {
    const v = localStorage.getItem(LAST_USER_KEY);
    return v && v.length > 0 ? v : null;
  } catch {
    return null;
  }
}

export function writeLastUserId(id: string | null) {
  try {
    if (id) localStorage.setItem(LAST_USER_KEY, id);
    else localStorage.removeItem(LAST_USER_KEY);
  } catch {
    /* storage blocked */
  }
}
