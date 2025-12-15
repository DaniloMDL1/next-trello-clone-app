"use client"

import { Button } from "@/components/ui/button"
import BoardListWrapper from "./BoardListWrapper"
import { AlertCircleIcon, Plus, X } from "lucide-react"
import { useActionState, useEffect, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { useParams } from "next/navigation"
import { createList } from "@/actions/listActions"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "sonner"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { useEventListener } from "usehooks-ts"

const ListForm = () => {
    const [isEditing, setIsEditing] = useState(false)

    const [state, formAction, isPending] = useActionState(createList, { success: false, error: null, fieldErrors: {} })

    const params = useParams()

    const inputRef = useRef<HTMLInputElement | null>(null)

    const handleEnableEditing = () => {
        setIsEditing(true)
    }

    const handleDisableEditing = () => {
        setIsEditing(false)
    }

    useEffect(() => {
        if(state.success) {
            toast.success("List has been created successfully")
            handleDisableEditing()
        } else {
            if(state.error) {
                toast.error(state.error)
            }
        }

    }, [state])

    useEffect(() => {
        if(isEditing) {
            inputRef.current?.focus()
        }

    }, [isEditing])

    const handleKeyDown = (e: KeyboardEvent) => {
        if(e.key === "Escape") {
            inputRef.current?.form?.requestSubmit()
        }
    }

    useEventListener("keydown", handleKeyDown)

    const titleError = state.fieldErrors.title ? state.fieldErrors.title[0] : null

    if(isEditing) {
        return (
            <BoardListWrapper>
                <form action={formAction} className="w-full bg-white shadow-md rounded-md p-4 space-y-2">
                    <Input 
                        id="title"
                        name="title"
                        placeholder="Enter a title for this list"
                        ref={inputRef}
                    />

                    <input type="hidden" name="boardId" value={params.boardId}/>

                    {titleError && (
                        <Alert variant={"destructive"}>
                            <AlertCircleIcon />
                            <AlertTitle>{titleError}</AlertTitle>
                        </Alert>
                    )}

                    <div className="flex justify-start items-center gap-2">
                        <Button disabled={isPending} type="submit" variant={"primary"} className="w-20">
                            {isPending ? <Spinner className="size-6"/> : "Add List"}
                        </Button>
                        <Button disabled={isPending} onClick={handleDisableEditing} type="button" variant={"ghost"} size={"icon-lg"}>
                            <X className="size-5 text-sky-700"/>
                        </Button>
                    </div>
                </form>
            </BoardListWrapper>
        )
    }

    return (
        <BoardListWrapper>
            <Button onClick={handleEnableEditing} variant={"listGhost"} className="w-full flex items-center justify-start">
                <Plus className="size-5"/>
                <span className="text-base font-semibold">Add a list</span>
            </Button>
        </BoardListWrapper>
    )
}
export default ListForm