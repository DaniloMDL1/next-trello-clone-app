"use client"

import { Board as BoardType } from "@/lib/generated/prisma/client"
import { Button } from "@/components/ui/button"
import { useActionState, useEffect, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { updateBoardTitle } from "@/actions/boardActions"
import { toast } from "sonner"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { AlertCircleIcon } from "lucide-react"

type Props = {
    board: BoardType
}

const BoardTitleForm = ({ board }: Props) => {
    const [isEditing, setIsEditing] = useState(false)
    
    const [state, formAction, isPending] = useActionState(updateBoardTitle, { success: false, error: null, fieldErrors: {} })
    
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
            toast.success("Board has been updated successfully")
            handleDisableEditing()
        } else {
            if(state.error) {
                toast.error(state.error)
            }
        }

    }, [state])

    const handleBlur = () => {
        inputRef.current?.form?.requestSubmit()
    }

    const titleError = state.fieldErrors.title ? state.fieldErrors.title[0] : null

    if(isEditing) {
        return (
            <form className="flex items-center gap-4" action={formAction}>
                <Input 
                    defaultValue={board.title}
                    className="text-white border-black/70"
                    id="title"
                    name="title"
                    ref={inputRef}
                    disabled={isPending}
                    onBlur={handleBlur}
                />
                {titleError && (
                    <Alert className="bg-black/20 border-none h-10" variant={"destructive"}>
                        <AlertCircleIcon />
                        <AlertTitle>{titleError}</AlertTitle>
                    </Alert>
                )}
                <input type="hidden" name="boardId" value={board.id}/>
            </form>
        )
    }

    return (
        <Button onClick={handleEnableEditing} variant={"boardGhost"}>
            {board.title}
        </Button>
    )
}
export default BoardTitleForm