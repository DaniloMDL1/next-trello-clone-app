"use client"

import { ReactNode, useState } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field"
import { z } from "zod"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "../ui/input"
import BoardImagePicker from "./BoardImagePicker"
import { createBoard } from "@/actions/boardActions"
import { toast } from "sonner"
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

type Props = {
    children: ReactNode,
    side?: "top" | "bottom" | "left" | "right",
    align?: "start" | "end" | "center",
    sideOffset?: number
}

const boardFormSchema = z.object({
    image: z.string().min(30, "Image is required"),
    title: z.string().min(1, "Title is required")
})

type BoardFormDataType = z.infer<typeof boardFormSchema>

const BoardFormPopover = ({ children, side = "bottom", align, sideOffset }: Props) => {
    const [isOpen, setIsOpen] = useState(false)

    const form = useForm<BoardFormDataType>({
        resolver: zodResolver(boardFormSchema),
        defaultValues: {
            image: "",
            title: ""
        }
    })

    const onSubmit = async (formData: BoardFormDataType) => {
        const response = await createBoard({ image: formData.image, title: formData.title })

        if(response.success) {
            toast.success("Board has been created successfully")
            setIsOpen(false)
        } else {
            toast.error(response.error)
        }
    }

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                {children}
            </PopoverTrigger>
            <PopoverContent side={side} align={align} sideOffset={sideOffset} className="w-[320px]">
                <h1 className="text-center font-medium">Create a Board</h1>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-4">

                        <Controller 
                            name="image"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>Select an Image</FieldLabel>

                                    <BoardImagePicker 
                                        onChange={field.onChange}
                                        value={field.value}
                                    />

                                    {fieldState.invalid && <FieldError errors={[fieldState.error]}/>}
                                </Field>
                            )}
                        />

                        <Controller 
                            name="title"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                                    <Input 
                                        id={field.name}
                                        {...field}
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Title"
                                    />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]}/>}
                                </Field>
                            )}
                        />
                        
                        <Button type="submit" disabled={form.formState.isSubmitting} className="w-full">
                            {form.formState.isSubmitting ? <Spinner className="size-6"/> : "Create Board"}
                        </Button>
                    </FieldGroup>
                </form>
            </PopoverContent>
        </Popover>
    )
}
export default BoardFormPopover