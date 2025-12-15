import { ReactNode } from "react"
import Sidebar from "../_components/Sidebar"

type Props = {
    children: ReactNode
}

const OrganizationLayout = ({ children }: Props) => {
    return (
        <div className="max-w-7xl mx-auto flex gap-6 pt-20 px-4 pb-10">
            <div className="w-67.5 shrink-0 max-md:hidden">
                <Sidebar />
            </div>
            <div className="flex-1">
                {children}
            </div>
        </div>
    )
}
export default OrganizationLayout