import { Separator } from "@/components/ui/separator"
import OrgInfo from "../_components/OrgInfo"
import Activity from "./_components/Activity"
import { Suspense } from "react"
import ActivitySkeleton from "@/components/skeletons/ActivitySkeleton"

const ActivityPage = async () => {

    return (
        <div className="">
            <OrgInfo />
            <Separator className="my-4"/>
            <Suspense fallback={<ActivitySkeleton />}>
                <Activity />
            </Suspense>
        </div>
    )
}
export default ActivityPage