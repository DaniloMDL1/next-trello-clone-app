import { EntityType } from "@/lib/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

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

        const logs = await prisma.auditLog.findMany({
            where: {
                orgId,
                entityId: cardId,
                entityType: EntityType.CARD
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 5
        })

        return Response.json(logs)

    } catch(error) {
        console.log(error)
        return new Response("Something went wrong", { status: 500 })
    }

}