"use client"

import { updateCardDesc } from "@/actions/cardActions"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { useCardDialogStore } from "@/hooks/useCardDialog"
import { CardWithListType } from "@/types/types"
import { AlertCircleIcon, AlignLeft, X } from "lucide-react"
import { useActionState, useEffect, useRef, useState } from "react"
import { toast } from "sonner"

type Props = {
    card: CardWithListType
}

const CardDialogDesc = ({ card }: Props) => {
    const [isEditing, setIsEditing] = useState(false)

    const { onClose } = useCardDialogStore()

    const textareaRef = useRef<HTMLTextAreaElement | null>(null)

    const [state, formAction, isPending] = useActionState(updateCardDesc, { success: false, error: null, fieldErrors: {} })

    const handleEnableEditing = () => {
        setIsEditing(true)
    }

    const handleDisableEditing = () => {
        setIsEditing(false)
    }

    useEffect(() => {
        if(isEditing) {
            textareaRef.current?.focus()
            textareaRef.current?.select()
        }

    }, [isEditing])

    useEffect(() => {
        if(state.success) {
            toast.success("Card has been updated successfully")
            handleDisableEditing()
            onClose()
        } else {
            if(state.error) {
                toast.error(state.error)
            }
        }

    }, [state])

    const descriptionError = state.fieldErrors.description ? state.fieldErrors.description[0] : null

    return (
        <div className="space-y-2"> 
            <div className="flex items-center gap-2">
                <AlignLeft className="text-muted-foreground size-6"/>
                <h3 className="font-semibold">Description</h3>
            </div>
            {isEditing ? (
                <form action={formAction} className="space-y-2">
                    <Textarea 
                        id="desc"
                        name="description"
                        className="resize-none h-30.5"
                        placeholder="Enter a description for this card..."
                        ref={textareaRef}
                        defaultValue={card.description ?? ""}
                    />
                    <input type="hidden" name="cardId" value={card.id}/>

                    {descriptionError && (
                        <Alert variant={"destructive"}>
                            <AlertCircleIcon />
                            <AlertTitle>{descriptionError}</AlertTitle>
                        </Alert>
                    )}

                    <div className="flex items-center gap-2">
                        <Button disabled={isPending} type="submit" className="w-20" variant={"primary"}>
                            {isPending ? <Spinner className="size-6"/> : "Update"}
                        </Button>
                        <Button onClick={handleDisableEditing} type="button" variant={"ghost"} size={"icon-lg"}>
                            <X className="size-5 text-sky-700"/>
                        </Button>
                    </div>
                </form>
            ) : (
                <div onClick={handleEnableEditing} role="button" className="w-full h-37.5 rounded-lg bg-accent p-3 hover:opacity-75 transition-all cursor-pointer overflow-y-auto">
                    <div className="">
                        <p className="">
                            {card.description || "Enter a description for this card..."}
                        </p>
                    </div>
                </div>
            )}
            
        </div>
    )
}
export default CardDialogDesc