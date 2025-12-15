import { Skeleton } from "../ui/skeleton"

const SidebarSkeleton = () => {
    return (
        <div className="w-full">
            <div className="flex justify-between mb-2 px-1 items-center gap-4">
                <Skeleton className="w-[70%] h-7"/>
                <Skeleton className="size-10"/>
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <Skeleton className="size-8"/>
                    <Skeleton className="w-[70%] h-7"/>
                </div>
                <div className="flex items-center gap-2">
                    <Skeleton className="size-8"/>
                    <Skeleton className="w-[70%] h-7"/>
                </div>
                <div className="flex items-center gap-2">
                    <Skeleton className="size-8"/>
                    <Skeleton className="w-[70%] h-7"/>
                </div>
            </div>  
        </div>
    )
}
export default SidebarSkeleton