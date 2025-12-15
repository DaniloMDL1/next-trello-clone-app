"use client"

import { updateListTitle } from "@/actions/listActions"
import { Input } from "@/components/ui/input"
import { ListWithCardsType } from "@/types/types"
import { useActionState, useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import ListOptions from "./ListOptions"

type Props = {
    list: ListWithCardsType
}

const BoardListHeader = ({ list }: Props) => {
    const [isEditing, setIsEditing] = useState(false)

    const [state, formAction, isPending] = useActionState(updateListTitle, { success: false, error: null, fieldErrors: {} })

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
            toast.success("List has been updated successfully")
            handleDisableEditing()
        } else {
            const errorMessage = state.fieldErrors.title?.[0] ?? state.error ?? null

            if(errorMessage) {
                toast.error(errorMessage)
            }
        }

    }, [state])

    const handleBlur = () => {
        inputRef.current?.form?.requestSubmit()
    }

    return (
        <div className="flex gap-2 items-center px-4">
            {isEditing ? (
                <form action={formAction} className="flex-1">
                    <Input 
                        defaultValue={list.title}
                        id="title"
                        name="title"
                        className="w-full"
                        ref={inputRef}
                        disabled={isPending}
                        onBlur={handleBlur}
                    />
                    <input type="hidden" name="listId" value={list.id}/>
                </form>
            ) : (
                <h3 onClick={handleEnableEditing} role="button" className="flex-1 truncate font-semibold text-neutral-800 cursor-pointer">
                    {list.title}
                </h3>
            )}

            <ListOptions list={list}/>
        </div>
    )
}
export default BoardListHeader