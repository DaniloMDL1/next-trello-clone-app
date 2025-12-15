import { Board as BoardType } from "@/lib/generated/prisma/client"
import BoardTitleForm from "./BoardTitleForm"
import DeleteBoardButton from "./DeleteBoardButton"

type Props = {
    board: BoardType
}

const BoardHeader = ({ board }: Props) => {
    return (
        <div className="fixed top-16 w-full bg-black/50 shadow-md z-50">
            <div className="flex items-center justify-between gap-4 h-16 px-4">
                <BoardTitleForm board={board}/>

                <DeleteBoardButton board={board}/>
            </div>
        </div>
    )
}
export default BoardHeader