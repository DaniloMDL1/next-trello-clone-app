"use client"

import { createCard } from "@/actions/cardActions"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircleIcon, Plus, X } from "lucide-react"
import { useParams } from "next/navigation"
import { useActionState, useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { useEventListener } from "usehooks-ts"

type Props = {
    listId: string
}

const CardForm = ({ listId }: Props) => {
    const [isEditing, setIsEditing] = useState(false)

    const [state, formAction, isPending] = useActionState(createCard, { success: false, error: null, fieldErrors: {} })

    const textareaRef = useRef<HTMLTextAreaElement | null>(null)

    const params = useParams()

    const handleEnableEditing = () => {
        setIsEditing(true)
    }

    const handleDisableEditing = () => {
        setIsEditing(false)
    }

    useEffect(() => {
        if(state.success) {
            toast.success("Card has been created successfully")
            handleDisableEditing()
        } else {
            if(state.error) {
                toast.error(state.error)
            }
        }

    }, [state])

    useEffect(() => {
        if(isEditing) {
            textareaRef.current?.focus()
        }

    }, [isEditing])

    const handleKeyDown = (e: KeyboardEvent) => {
        if(e.key === "Escape") {
            textareaRef.current?.form?.requestSubmit()
        }
    }

    useEventListener("keydown", handleKeyDown)

    const titleError = state.fieldErrors.title ? state.fieldErrors.title[0] : null

    if(isEditing) {
        return (
            <form action={formAction} className="w-full space-y-2">
                <Textarea 
                    id="title"
                    name="title"
                    className="resize-none"
                    placeholder="Enter a title for this card..."
                    ref={textareaRef}
                />

                <input type="hidden" name="listId" value={listId}/>
                <input type="hidden" name="boardId" value={params.boardId}/>

                {titleError && (
                    <Alert variant={"destructive"}>
                        <AlertCircleIcon />
                        <AlertTitle>{titleError}</AlertTitle>
                    </Alert>
                )}

                <div className="flex justify-start items-center gap-2">
                    <Button disabled={isPending} type="submit" variant={"primary"} className="w-20">
                        {isPending ? <Spinner className="size-6"/> : "Add Card"}
                    </Button>
                    <Button disabled={isPending} onClick={handleDisableEditing} type="button" variant={"ghost"} size={"icon-lg"}>
                        <X className="size-5 text-sky-700"/>
                    </Button>
                </div>
            </form>
        )
    }

    return (
        <Button onClick={handleEnableEditing} variant={"ghost"} className="w-full flex items-center justify-start text-muted-foreground hover:text-sky-700 hover:bg-neutral-200/50">
            <Plus className="size-4"/>
            <span className="font-semibold">Add a card</span>
        </Button>
    )
}
export default CardForm