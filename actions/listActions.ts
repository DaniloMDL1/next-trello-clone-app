"use server"

import { List as ListType } from "@/lib/generated/prisma/client"
import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const createListFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    boardId: z.string({ error: "BoardId is required" })
})

type CreateListStateType = {
    success: boolean,
    error: string | null,
    fieldErrors: {
        title?: string[],
        boardId?: string[]
    }
}

const createList = async (prevState: CreateListStateType, formData: FormData) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized", fieldErrors: {} }

    const title = formData.get("title") as string
    const boardId = formData.get("boardId") as string

    const validatedFields = createListFormSchema.safeParse({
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

        const board = await prisma.board.findUnique({
            where: {
                id: data.boardId,
                orgId
            }
        })

        if(!board) return { success: false, error: "Board not found", fieldErrors: {} }

        const lastList = await prisma.list.findFirst({
            where: { boardId: data.boardId },
            orderBy: { order: "desc" },
            select: { order: true }
        })

        const newOrder = lastList ? lastList.order + 1 : 1

        await prisma.list.create({
            data: {
                boardId: data.boardId,
                title: data.title,
                order: newOrder
            }
        })

        revalidatePath(`/board/${data.boardId}`)

        return { success: true, error: null, fieldErrors: {} }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong", fieldErrors: {} }
    }
}

const orderLists = async (lists: ListType[], boardId: string) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized" }

    try {   
        const transaction = lists.map((list) =>
            prisma.list.update({
                where: {
                    id: list.id,
                    board: {
                        orgId
                    }
                },
                data: {
                    order: list.order
                }
            })
        )

        await prisma.$transaction(transaction)

        revalidatePath(`/board/${boardId}`)

        return { success: true, error: null }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong" }
    }
}

const updateListTitleFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    listId: z.string({ error: "ListId is required" })
})

type UpdateListTitleStateType = {
    success: boolean,
    error: string | null,
    fieldErrors: {
        title?: string[],
        boardId?: string[]
    }
}

const updateListTitle = async (prevState: UpdateListTitleStateType, formData: FormData) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized", fieldErrors: {} }

    const title = formData.get("title") as string
    const listId = formData.get("listId") as string

    const validatedFields = updateListTitleFormSchema.safeParse({
        title,
        listId
    })

    if(!validatedFields.success) {
        const tree = z.treeifyError(validatedFields.error)

        return {
            success: false,
            error: null,
            fieldErrors: {
                title: tree.properties?.title?.errors,
                boardId: tree.properties?.listId?.errors
            }
        }
    }

    const data = validatedFields.data

    try {

        const updatedList = await prisma.list.update({
            where: {
                id: data.listId,
                board: {
                    orgId
                }
            },
            data: {
                title: data.title
            }
        })

        revalidatePath(`/board/${updatedList.boardId}`)

        return { success: true, error: null, fieldErrors: {} }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong", fieldErrors: {} }
    }
}

const deleteList = async (listId: string) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return

    try {
        const list = await prisma.list.findUnique({
            where: {
                id: listId,
                board: {
                    orgId
                }
            }
        })

        if(!list) return
        
        await prisma.list.delete({
            where: {
                id: listId,
                board: {
                    orgId
                }
            }
        })

        revalidatePath(`/board/${list.boardId}`)

    } catch(error) {
        console.log(error)
        return
    }
}

const copyList = async (listId: string) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized" }

    try {
        const list = await prisma.list.findUnique({
            where: {
                id: listId,
                board: {
                    orgId
                }
            },
            include: {
                cards: true
            }
        })

        if(!list) return { success: false, error: "List not found" }

        const lastList = await prisma.list.findFirst({
            where: { boardId: list.boardId },
            orderBy: { order: "desc" },
            select: {
                order: true
            }
        })

        const newOrder = lastList ? lastList.order + 1 : 1

        await prisma.list.create({
            data: {
                title: `${list.title} - Copy`,
                boardId: list.boardId,
                order: newOrder,
                cards: {
                    createMany: {
                        data: list.cards.map((card) => ({
                            title: card.title,
                            description: card.description,
                            order: card.order
                        }))
                    }
                }
            }
        })

        revalidatePath(`/board/${list.boardId}`)

        return { success: true, error: null }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong" }
    }

}

export { createList, orderLists, updateListTitle, deleteList, copyList }