import { NextResponse } from "next/server";

export function proxy() {
  return NextResponse.redirect(
    "https://www.mein-schwarzwaldhaeusle.de/unterkuenfte/zaehringer-huette?adults=2",
    308,
  );
}

export const config = {
  matcher: "/reservieren",
};
