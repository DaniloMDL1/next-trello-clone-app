import { ReactNode } from "react"
import Header from "./_components/Header"

type Props = {
    children: ReactNode
}

const MarketingLayout = ({ children }: Props) => {
    return (
        <div className="h-full bg-slate-100">
            <Header />
            <div className="pt-20 px-4">
                {children}
            </div>
        </div>
    )
}
export default MarketingLayout