import { ReactNode } from "react"

type Props = {
    children: ReactNode
}

const ClerkLayout = ({ children }: Props) => {
    return (
        <div className="h-full flex justify-center items-center">
            {children}
        </div>
    )
}
export default ClerkLayout