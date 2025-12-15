import { AuditLog as AuditLogType } from "./generated/prisma/client";

export const generateLogMessages = (log: AuditLogType) => {
    const { action, entityType, entityTitle } = log

    switch(action) {
        case "CREATE":
            return `created ${entityType.toLowerCase()} "${entityTitle}"`
        case "UPDATE":
            return `updated ${entityType.toLowerCase()} "${entityTitle}"`
        case "DELETE":
            return `deleted ${entityType.toLowerCase()} "${entityTitle}"`
    }
}