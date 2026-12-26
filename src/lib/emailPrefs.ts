/**
 * Community email consent.
 *
 * Stored on the Supabase auth user (user_metadata), not on the profile, so it works for every way of
 * joining (LinkedIn, Google, email) and before a profile exists:
 *   email_opt_in      true | false
 *   email_opt_in_at   ISO date of the last change (proof of when consent was given or withdrawn)
 *   email_opt_in_source  'signup' | 'settings'
 *
 * Who to email (Supabase SQL editor):
 *   SELECT email FROM auth.users WHERE (raw_user_meta_data->>'email_opt_in')::boolean IS TRUE;
 *
 * The sign-up checkbox starts unticked (explicit opt-in). OAuth sign-ins leave the site, so the choice is
 * kept in localStorage until the member is back and signed in; the Header then saves it on any page.
 */
import type { SupabaseClient, User } from '@supabase/supabase-js';

const PENDING_KEY = 'vc_email_opt_in_pending';
const PENDING_TTL_MS = 60 * 60 * 1000;   // a tick is only applied to a sign-in within the next hour

export function optInMetadata(on: boolean, source: 'signup' | 'settings') {
  return { email_opt_in: on, email_opt_in_at: new Date().toISOString(), email_opt_in_source: source };
}

export function isOptedIn(user: Pick<User, 'user_metadata'> | null | undefined): boolean {
  return user?.user_metadata?.email_opt_in === true;
}

/** Remember the sign-up checkbox until the member is signed in (survives the LinkedIn/Google redirect) */
export function setPendingOptIn(on: boolean) {
  try {
    if (on) localStorage.setItem(PENDING_KEY, String(Date.now()));
    else localStorage.removeItem(PENDING_KEY);
  } catch { /* storage unavailable */ }
}

function hasPendingOptIn(): boolean {
  try {
    const at = Number(localStorage.getItem(PENDING_KEY));
    if (at && Date.now() - at < PENDING_TTL_MS) return true;
    localStorage.removeItem(PENDING_KEY);   // missing or expired
    return false;
  } catch { return false; }
}

/**
 * Save a ticked sign-up checkbox to the signed-in account. Only ever turns emails ON — an unticked box at
 * sign-in never withdraws an earlier opt-in (that's done with the switch on the edit page or an unsubscribe
 * link). The pending flag is cleared only after a successful save, so an interrupted save retries on the next page.
 * Call outside onAuthStateChange callbacks (setTimeout) — Supabase calls inside them can deadlock.
 */
let applying = false;   // auth events can fire twice on load — save once

export async function applyPendingOptIn(client: SupabaseClient, user: User) {
  if (applying || !hasPendingOptIn()) return;
  if (isOptedIn(user)) { setPendingOptIn(false); return; }
  applying = true;
  try {
    const { error } = await client.auth.updateUser({ data: optInMetadata(true, 'signup') });
    if (!error) setPendingOptIn(false);
  } finally {
    applying = false;
  }
}
