import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"

export async function GET(
    request: Request,
    { params }: { params: Promise<{ cardId: string }>}
) {
    const { cardId } = await params

    const { userId, orgId } = await auth()

    if(!userId || !orgId) {
        return new Response("Not authorized", { status: 401 })
    }

    try {
        const card = await prisma.card.findUnique({
            where: {
                id: cardId,
                list: {
                    board: {
                        orgId
                    }
                }
            },
            include: {
                list: true
            }
        })

        return Response.json(card)

    } catch(error) {
        console.log(error)
        return new Response("Something went wrong", { status: 500 })
    }
}