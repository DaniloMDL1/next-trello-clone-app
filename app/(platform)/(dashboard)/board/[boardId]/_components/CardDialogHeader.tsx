"use client"

import { updateCardTitle } from "@/actions/cardActions"
import { Input } from "@/components/ui/input"
import { useCardDialogStore } from "@/hooks/useCardDialog"
import { CardWithListType } from "@/types/types"
import { Layout } from "lucide-react"
import { useActionState, useEffect, useRef, useState } from "react"
import { toast } from "sonner"

type Props = {
    card: CardWithListType
}

const CardDialogHeader = ({ card }: Props) => {
    const [isEditing, setIsEditing] = useState(false)

    const { onClose } = useCardDialogStore()

    const [state, formAction, isPending] = useActionState(updateCardTitle, { success: false, error: null, fieldErrors: {} })
    
    const inputRef = useRef<HTMLInputElement | null>(null)

    const handleEnableEditing = () => {
        setIsEditing(true)
    }

    const handleDisableEditing = () => {
        setIsEditing(false)
    }

    useEffect(() => {
        if(isEditing) {
            inputRef.current?.focus()
            inputRef.current?.select()
        }

    }, [isEditing])

    useEffect(() => {
        if(state.success) {
            toast.success("Card has been updated successfully")
            onClose()
            handleDisableEditing()
        } else {
            const errorMessage = state.fieldErrors.title?.[0] ?? state.error ?? null

            if(errorMessage) {
                toast.error(errorMessage)
            }
        }

    }, [state])

    return (
        <div className="flex gap-2">
            <Layout className="size-6 text-muted-foreground"/>

            <div className="flex-1 w-0">
                {isEditing ? (
                    <form action={formAction} className="flex gap-2">
                        <Input 
                            defaultValue={card.title}
                            id="title"
                            name="title"
                            className="w-fit"
                            ref={inputRef}
                            disabled={isPending}
                        />
                        <input type="hidden" name="cardId" value={card.id}/>
                    </form>
                ) : (
                    <h3 onClick={handleEnableEditing} role="button" className="truncate font-semibold text-neutral-800 cursor-pointer">
                        {card.title}
                    </h3>
                )}

                <div className="text-muted-foreground">
                    in list <span className="underline hover:text-neutral-800">{card.list.title}</span>
                </div>
            </div>
        </div>
    )
}
export default CardDialogHeader