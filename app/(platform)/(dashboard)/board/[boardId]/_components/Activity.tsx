"use client"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { AuditLog as AuditLogType } from "@/lib/generated/prisma/client"
import { generateLogMessages } from "@/lib/generateLogMessages"
import { ActivityIcon } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

type Props = {
    logs: AuditLogType[]
}

const Activity = ({ logs }: Props) => {
    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <ActivityIcon className="text-muted-foreground size-6"/>
                <h3 className="font-semibold">Activity</h3>
            </div>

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
    )
}
export default Activity