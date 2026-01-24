import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'

export async function middleware(request: NextRequest) {
    const { supabase, response } = await updateSession(request) as any

    const { data: { user } } = await supabase.auth.getUser()

    // Redirect to login if not authenticated and trying to access protected routes
    if (!user && (request.nextUrl.pathname === '/' || request.nextUrl.pathname.startsWith('/dashboard'))) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    // Redirect to home if authenticated and trying to access login
    if (user && request.nextUrl.pathname === '/login') {
        return NextResponse.redirect(new URL('/', request.url))
    }

    return response
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * Feel free to modify this pattern to include more paths.
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
