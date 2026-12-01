import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { safeNextPath } from "../../../lib/safe-redirect";
import { createClient } from "../../../lib/supabase/server";

const types: EmailOtpType[] = ["signup", "email", "recovery", "invite", "email_change", "magiclink"];

/** Destino del enlace de confirmación: acepta el flujo PKCE (?code) y el de token_hash. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const supabase = await createClient();
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = types.find((item) => item === params.get("type"));
  if (supabase) {
    const result = code ? await supabase.auth.exchangeCodeForSession(code) : tokenHash && type ? await supabase.auth.verifyOtp({ token_hash: tokenHash, type }) : null;
    if (result && !result.error) return NextResponse.redirect(new URL(safeNextPath(params.get("next")), request.url));
  }
  return NextResponse.redirect(new URL("/login?error=confirmacion", request.url));
}
