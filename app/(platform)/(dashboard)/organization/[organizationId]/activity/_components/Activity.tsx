import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { generateLogMessages } from "@/lib/generateLogMessages"
import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { formatDistanceToNow } from "date-fns"
import { redirect } from "next/navigation"

const Activity = async () => {
    const { orgId } = await auth()

    if(!orgId) {
        redirect(`/select-org`)
    }

    const logs = await prisma.auditLog.findMany({
        where: { orgId },
        orderBy: { createdAt: "desc" }
    })

    return (
        <div>
            <div className="flex flex-col gap-4">
                {logs.map((log) => (
                    <div key={log.id} className="flex gap-2">
                        <Avatar>
                            <AvatarImage src={log.userImage} />
                        </Avatar>

                        <div className="flex-1">
                            <div className="flex gap-1">
                                <span className="font-medium">{log.userName}</span>
                                <span className="text-muted-foreground">
                                    {generateLogMessages(log)}
                                </span>
                            </div>

                            <p className="text-muted-foreground font-medium text-sm">
                                {formatDistanceToNow(new Date(log.createdAt), { addSuffix: true })}
                            </p>

                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}
export default Activity