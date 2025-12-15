import { Skeleton } from "../ui/skeleton"

const OrgInfoSkeleton = () => {
    return (
         <div className="flex gap-2">
            <Skeleton className="size-16 rounded-md"/>

            <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-36"/>

                <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <Skeleton className="w-7 h-5"/>
                    <Skeleton className="w-10 h-5"/>
                </div>
            </div>

        </div>
    )
}
export default OrgInfoSkeleton