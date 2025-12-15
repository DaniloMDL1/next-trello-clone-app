import { ReactNode } from "react"
import Header from "./_components/Header"

type Props = {
    children: ReactNode
}

const DashboardLayout = ({ children }: Props) => {
    return (
        <div className="h-full">
            <Header />   
            <div className="h-full">
                {children}
            </div>
        </div>
    )
}
export default DashboardLayout