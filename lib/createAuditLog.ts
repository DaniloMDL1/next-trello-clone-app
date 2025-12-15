import { auth, currentUser } from "@clerk/nextjs/server"
import prisma from "./prisma"
import { Action, EntityType } from "./generated/prisma/enums"

type Props = {
    action: Action,
    entityType: EntityType,
    entityId: string,
    entityTitle: string
}

export const createAuditLog = async ({ action, entityType, entityId, entityTitle }: Props) => {
    const { orgId } = await auth()

    const user = await currentUser()

    if(!user || !orgId) return

    try {

        await prisma.auditLog.create({
            data: {
                userId: user.id,
                userImage: user.imageUrl,
                userName: `${user.firstName} ${user.lastName}`,
                orgId,
                action,
                entityType,
                entityId,
                entityTitle
            }
        })

    } catch(error) {
        console.log(error)
    }
}