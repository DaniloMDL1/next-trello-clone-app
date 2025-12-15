"use client"

import { copyCard, deleteCard } from "@/actions/cardActions"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { useCardDialogStore } from "@/hooks/useCardDialog"
import { CardWithListType } from "@/types/types"
import { Copy, Trash } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

type Props = {
    card: CardWithListType
}

const CardDialogActions = ({ card }: Props) => {
    const { onClose } = useCardDialogStore()

    const [isDeletePending, setIsDeletePending] = useState(false)
    const [isCopyPending, setIsCopyPending] = useState(false)

    const handleDeleteCard = async () => {
        setIsDeletePending(true)
        const response = await deleteCard(card.id)

        if(response.success) {
            toast.success("Card has been deleted successfully")
            onClose()
        } else {
            toast.error(response.error)
        }

        setIsDeletePending(false)
    }

    const handleCopy = async () => {
        setIsCopyPending(true)
        const response = await copyCard(card.id)

        if(response.success) {
            toast.success("Card has been copied successfully")
        } else {
            toast.error(response.error)
        }

        setIsCopyPending(false)
        onClose()
    }

    return (
        <div>
            <h3 className="font-semibold mb-2">Actions</h3>

            <div className="flex items-center gap-4">
                <Button onClick={handleDeleteCard} variant={"outline"} className="text-red-600 hover:text-red-700 flex-1">
                    {isDeletePending ? <Spinner className="size-4"/> : (
                        <>
                            <Trash className="size-4"/>
                            <span>Delete</span>
                        </>
                    )}
                </Button>
                <Button onClick={handleCopy} disabled={isCopyPending} variant={"outline"} className="hover:text-emerald-700 flex-1">
                    {isCopyPending ? <Spinner className="size-4"/> : (
                        <>
                            <Copy className="size-4"/>
                            <span>Copy</span>
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
export default CardDialogActions