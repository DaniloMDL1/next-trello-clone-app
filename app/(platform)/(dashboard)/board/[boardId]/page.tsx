import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import BoardListContainer from "./_components/BoardListContainer"

type Props = {
    params: Promise<{ boardId: string }>
}

const BoardIdPage = async ({ params }: Props) => {
    const { boardId } = await params

    const { orgId } = await auth()

    if(!orgId) {
        redirect("/select-org")
    }

    const boardLists = await prisma.list.findMany({
        where: {
            boardId,
            board: {
                orgId
            }
        },
        include: {
            cards: {
                orderBy: { order: "asc" }
            }
        },
        orderBy: { order: "asc" }
    })

    return (
        <div className="h-full overflow-x-auto">
            <BoardListContainer 
                boardLists={boardLists}
                boardId={boardId}
            />
        </div>
    )
}
export default BoardIdPage