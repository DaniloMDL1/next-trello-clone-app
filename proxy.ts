import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isPublicRoute = createRouteMatcher(["/sign-up(.*)", "/sign-in(.*)", "/"])

export default clerkMiddleware(async (auth, req) => {
    const { userId, orgId, redirectToSignIn } = await auth()

    if(userId && isPublicRoute(req)) {
        let path = "/select-org"

        if(orgId) {
            path = `/organization/${orgId}`
        }

        return NextResponse.redirect(new URL(path, req.url))
    }

    if(!userId && !isPublicRoute(req)) {
        redirectToSignIn({ returnBackUrl: req.url })
    }

})

export const config = {
    matcher: [
        '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
        '/(api|trpc)(.*)',
    ],
}