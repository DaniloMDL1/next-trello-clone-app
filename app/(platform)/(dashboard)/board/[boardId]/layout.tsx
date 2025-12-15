import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { notFound, redirect } from "next/navigation"
import { ReactNode } from "react"
import BoardHeader from "./_components/BoardHeader"

type Props = {
    children: ReactNode,
    params: Promise<{ boardId: string }>
}

const BoardIdLayout = async ({ children, params }: Props) => {
    const { boardId } = await params

    const { orgId } = await auth()

    if(!orgId) {
        redirect("/select-org")
    }

    const board = await prisma.board.findUnique({
        where: {
            id: boardId,
            orgId
        }
    })

    if(!board) {
        notFound()
    }

    return (
        <div style={{ backgroundImage: `url(${board.imageFullUrl})`}} className="h-full relative bg-no-repeat bg-cover bg-center">
            <BoardHeader board={board}/>
            <div className="absolute inset-0 bg-black/20"/>
            <div className="relative h-full pt-35 px-4 pb-4">
                {children}
            </div>
        </div>
    )
}
export default BoardIdLayout