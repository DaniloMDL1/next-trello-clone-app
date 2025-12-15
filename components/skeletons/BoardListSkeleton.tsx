import { Skeleton } from "../ui/skeleton"

const BoardListSkeleton = () => {
    return (
        <div className="space-y-4">

            <div className="flex items-center gap-2">
                <Skeleton className="size-6"/>
                <Skeleton className="h-5 w-30"/>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={index} className="aspect-video"/>
                ))}
            </div>
        </div>
    )
}
export default BoardListSkeleton