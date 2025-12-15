import { Separator } from "@/components/ui/separator"
import BoardList from "./_components/BoardList"
import OrgInfo from "./_components/OrgInfo"
import { Suspense } from "react"
import BoardListSkeleton from "@/components/skeletons/BoardListSkeleton"

const OrganizationIdPage = () => {
    return (
        <div>
            <OrgInfo />
            <Separator className="my-4"/>
            <Suspense fallback={<BoardListSkeleton />}>
                <BoardList />
            </Suspense>
        </div>
    )
}
export default OrganizationIdPage