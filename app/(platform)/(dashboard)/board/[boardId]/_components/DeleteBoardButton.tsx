"use client"

import { Board as BoardType } from "@/lib/generated/prisma/client"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Ellipsis } from "lucide-react"
import { useState } from "react"
import { deleteBoard } from "@/actions/boardActions"
import { useFormStatus } from "react-dom"
import { Spinner } from "@/components/ui/spinner"

type Props = {
    board: BoardType
}

const DeleteButton = () => {
    const { pending: isPending } = useFormStatus()

    return (
        <Button disabled={isPending} variant={"destructive"} className="w-20">
            {isPending ? <Spinner className="size-6"/> : "Confirm"}
        </Button>
    )
}

const DeleteBoardButton = ({ board }: Props) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <Button onClick={() => setIsOpen(true)} variant={"boardGhost"} size={"icon"}>
                <Ellipsis />
            </Button>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete {board.title} Board</DialogTitle>
                        <DialogDescription>
                            This action cannot be undone. This will permanently delete the board.
                        </DialogDescription>
                    </DialogHeader>

                    <form action={deleteBoard.bind(null, board.id)} className="flex justify-end">
                        <DeleteButton />
                    </form>
                </DialogContent>
            </Dialog>
        </>
    )
}
export default DeleteBoardButton