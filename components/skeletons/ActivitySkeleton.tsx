import { Skeleton } from "../ui/skeleton"

const ActivitySkeleton = () => {
    return (
        <div className="flex flex-col gap-4">
            {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex gap-2">
                    <Skeleton className="size-8 rounded-full"/>

                    <div className="flex-1 flex flex-col gap-1">
                        <div className="flex gap-1">
                            <Skeleton className="h-6 w-20"/>
                            <Skeleton className="h-6 w-35"/>
                        </div>

                        <Skeleton className="h-6 w-16"/>

                    </div>
                </div>
            ))}
        </div>
    )
}
export default ActivitySkeleton