import { ReactNode } from "react"

type Props = {
    children: ReactNode
}

const BoardListWrapper = ({ children }: Props) => {
    return (
        <div className="shrink-0 h-full w-67.5 select-none">
            {children}
        </div>
    )
}
export default BoardListWrapper