import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    const user = request.cookies.get("user")?.value;
    const pathname = request.nextUrl.pathname;

    console.log("✅ Middleware triggered on:", pathname, "| user:", user);

    const isAuthPage = pathname === "/login" || pathname === "/register";
    const isProtectedPage = pathname === "/landing";

    if (!user && isProtectedPage) {
        // User is not logged in but tries to access protected page
        return NextResponse.redirect(new URL("/login", request.url));
    }

    if (user && isAuthPage) {
        // User is logged in but tries to access login/register
        return NextResponse.redirect(new URL("/landing", request.url));
    }

    if (pathname === "/") {
        return NextResponse.redirect(
            new URL(user ? "/landing" : "/login", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next|api|static|favicon.ico).*)'],
};
