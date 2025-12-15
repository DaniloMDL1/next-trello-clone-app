import BoardFormPopover from "@/components/form/BoardFormPopover"
import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { Layout } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"

const BoardList = async () => {

    const { orgId } = await auth()

    if(!orgId) {
        redirect("/select-org")
    }

    const boards = await prisma.board.findMany({
        where: {
            orgId
        },
        orderBy: { createdAt: "desc" }
    })

    return (
        <div className="space-y-4">

            <div className="flex items-center gap-2">
                <Layout className="size-6 text-sky-700"/>
                <h3 className="font-medium">Your Boards</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

                {boards.map((board) => (
                    <Link key={board.id} href={`/board/${board.id}`} className="block aspect-video relative overflow-hidden group">
                        <Image 
                            src={board.imageThumbUrl}
                            alt="Board Image"
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            loading="eager"
                            className="rounded-md object-cover"
                        />

                        <div className="absolute top-0 opacity-0 group-hover:opacity-100 transition-all bg-black/50 text-white w-full truncate p-1 rounded-tl-md rounded-tr-md">
                            {board.title}
                        </div>
                    </Link>
                ))}

                <BoardFormPopover side="right">
                    <div role="button" className="bg-accent aspect-video w-full h-full relative flex flex-col items-center justify-center rounded-md overflow-hidden hover:opacity-75 transition-all cursor-pointer">
                        <p className="text-sm">Create a Board</p>
                    </div>
                </BoardFormPopover>

            </div>

        </div>
    )
}
export default BoardList