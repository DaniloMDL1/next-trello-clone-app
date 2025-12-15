"use server"

import { createAuditLog } from "@/lib/createAuditLog"
import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

type CreateBoardProps = {
    image: string,
    title: string
}

const createBoard = async ({ image, title }: CreateBoardProps) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized" }

    const [imageId, imageFullUrl, imageThumbUrl, imageUserName, imageLinkHtml] = image.split("|")

    try {

        const board = await prisma.board.create({
            data: {
                orgId,
                title,
                imageId,
                imageFullUrl,
                imageThumbUrl,
                imageUserName,
                imageLinkHtml
            }
        })

        await createAuditLog({
            action: "CREATE",
            entityType: "BOARD",
            entityId: board.id,
            entityTitle: board.title
        })

        revalidatePath(`/organization/${orgId}`)

        return { success: true, error: null }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong" }
    }
}

const updateBoardTitleFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    boardId: z.string({ error: "BoardId is required" })
})

type StateType = {
    success: boolean,
    error: string | null,
    fieldErrors: {
        title?: string[],
        boardId?: string[]
    }
}

const updateBoardTitle = async (prevState: StateType, formData: FormData) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized", fieldErrors: {} }

    const title = formData.get("title") as string
    const boardId = formData.get("boardId") as string

    const validatedFields = updateBoardTitleFormSchema.safeParse({
        title,
        boardId
    })

    if(!validatedFields.success) {
        const tree = z.treeifyError(validatedFields.error)

        return { 
            success: false, 
            error: null,
            fieldErrors: {
                title: tree.properties?.title?.errors,
                boardId: tree.properties?.boardId?.errors
            }
        }
    }

    const data = validatedFields.data

    try {

        const board = await prisma.board.update({
            where: {
                id: boardId,
                orgId
            },
            data: {
                title: data.title
            }
        })

        await createAuditLog({
            action: "UPDATE",
            entityId: board.id,
            entityTitle: board.title,
            entityType: "BOARD"
        })

        revalidatePath(`/board/${boardId}`)

        return { success: true, error: null, fieldErrors: {} }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong", fieldErrors: {} }
    }
}

const deleteBoard = async (boardId: string) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return

    try {
        await prisma.board.delete({
            where: {
                id: boardId,
                orgId
            }
        })

    } catch(error) {
        console.log(error)
        return
    }

    revalidatePath(`/organization/${orgId}`)
    redirect(`/organization/${orgId}`)
}

export { createBoard, updateBoardTitle, deleteBoard }