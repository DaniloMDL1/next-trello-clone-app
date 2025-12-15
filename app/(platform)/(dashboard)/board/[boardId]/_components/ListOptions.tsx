"use client"

import { copyList, deleteList } from "@/actions/listActions"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Spinner } from "@/components/ui/spinner"
import { List as ListType } from "@/lib/generated/prisma/client"
import { Copy, Ellipsis, Trash } from "lucide-react"
import { useState } from "react"
import { useFormStatus } from "react-dom"
import { toast } from "sonner"

type Props = {
    list: ListType
}

const DeleteListButton = () => {
    const { pending: isPending } = useFormStatus()

    return (
        <Button variant={"outline"} className="text-red-600 hover:text-red-700 w-full">
            {isPending ? <Spinner className="size-4"/> : (
                <>
                    <Trash className="size-4"/>
                    <span>Delete</span>
                </>
            )}
        </Button>
    )
}

const ListOptions = ({ list }: Props) => {
    const [isOpen, setIsOpen] = useState(false)

    const [isPending, setIsPending] = useState(false)

    const handleCopyList = async () => {
        setIsPending(true)
        const response = await copyList(list.id)

        if(response.success) {
            toast.success("List has been copied successfully")
            setIsPending(false)
        } else {
            toast.error(response.error)
            setIsPending(false)
        }

        setIsOpen(false)
    }

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                <Button variant={"ghost"} size={"icon"} className="hover:bg-neutral-200/50 hover:text-sky-700">
                    <Ellipsis />
                </Button>
            </PopoverTrigger>
            <PopoverContent side="bottom" className="w-60 space-y-2">
                <h3 className="font-medium text-center text-sm">List Options</h3>
                
                <div className="flex flex-col gap-2">
                    <Button onClick={handleCopyList} disabled={isPending} variant={"outline"} className="hover:text-emerald-700 w-full">
                        {isPending ? <Spinner className="size-4"/> : (
                            <>
                                <Copy className="size-4"/>
                                <span>Copy</span>
                            </>
                        )}
                    </Button>

                    <form action={deleteList.bind(null, list.id)}>
                        <DeleteListButton />
                    </form>
                </div>

            </PopoverContent>
        </Popover>
    )
}
export default ListOptions