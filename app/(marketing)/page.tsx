import { Button } from "@/components/ui/button"
import { LayoutDashboard } from "lucide-react"
import Link from "next/link"

const MarketingPage = () => {
    return (
        <div className="flex flex-col justify-center items-center pt-10">

            <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 border shadow-md p-4 uppercase rounded-full text-sky-700 bg-sky-100">
                    <LayoutDashboard className="size-6"/>
                    <span className="text-lg font-semibold">The Visual Way to Workflow</span>
                </div>
                <h1 className="text-3xl text-center font-semibold text-neutral-800">
                    Your Kanban,
                </h1>
                <div className="text-xl font-semibold bg-linear-to-r from-sky-500/80 to-sky-700/50 text-white p-3 rounded-lg">
                    Simplified and in Sync.
                </div>
            </div>

            <div className="max-w-md text-lg text-gray-700 p-2 font-medium text-center mt-4">
                Taskify takes the complexity out of project management. Organize tasks on boards, track progress visually, and keep your team aligned. All the power, none of the clutter.
            </div>

            <Button asChild>
                <Link href={"/sign-up"}>
                    Get Started with a Free Board
                </Link>
            </Button>

        </div>
    )
}
export default MarketingPage