"use server"

import { createAuditLog } from "@/lib/createAuditLog"
import { Card as CardType } from "@/lib/generated/prisma/client"
import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const createCardFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    listId: z.string({ error: "ListId is required" }),
    boardId: z.string({ error: "BoardId is required"})
})

type CreateCardStateType = {
    success: boolean,
    error: string | null,
    fieldErrors: {
        title?: string[],
        listId?: string[]
    }
}

const createCard = async (prevState: CreateCardStateType, formData: FormData) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized", fieldErrors: {} }

    const title = formData.get("title") as string
    const listId = formData.get("listId") as string
    const boardId = formData.get("boardId") as string

    const validatedFields = createCardFormSchema.safeParse({
        title,
        listId,
        boardId
    })

    if(!validatedFields.success) {
        const tree = z.treeifyError(validatedFields.error)

        return {
            success: false,
            error: null,
            fieldErrors: {
                title: tree.properties?.title?.errors,
                listId: tree.properties?.listId?.errors,
                boardId: tree.properties?.boardId?.errors
            }
        }
    } 

    const data = validatedFields.data

    try {

        const list = await prisma.list.findUnique({
            where: {
                id: data.listId,
            }
        })

        if(!list) return { success: false, error: "List not found", fieldErrors: {} }

        const lastCard = await prisma.card.findFirst({
            where: { listId: data.listId },
            orderBy: { order: "desc" },
            select: { order: true }
        })

        const newOrder = lastCard ? lastCard.order + 1 : 1

        const card = await prisma.card.create({
            data: {
                listId: data.listId,
                title: data.title,
                order: newOrder
            }
        })

        await createAuditLog({
            action: "CREATE",
            entityType: "CARD",
            entityId: card.id,
            entityTitle: card.title
        })

        revalidatePath(`/board/${data.boardId}`)

        return { success: true, error: null, fieldErrors: {} }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong", fieldErrors: {} }
    }
}

const orderCards = async (cards: CardType[], boardId: string) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized" }

    try {
        const transaction = cards.map((card) => 
            prisma.card.update({
                where: {
                    id: card.id,
                    list: {
                        board: {
                            orgId
                        }
                    }
                },
                data: {
                    order: card.order,
                    listId: card.listId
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

const updateCardTitleFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    cardId: z.string({ error: "CardId is required" }),
})

type UpdateCardTitleStateType = {
    success: boolean,
    error: string | null,
    fieldErrors: {
        title?: string[],
        cardId?: string[]
    }
}

const updateCardTitle = async (prevState: UpdateCardTitleStateType, formData: FormData) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized", fieldErrors: {} }

    const title = formData.get("title") as string
    const cardId = formData.get("cardId") as string
    
    const validatedFields = updateCardTitleFormSchema.safeParse({
        title,
        cardId
    })

    if(!validatedFields.success) {
        const tree = z.treeifyError(validatedFields.error)

        return { 
            success: false, 
            error: null,
            fieldErrors: {
                title: tree.properties?.title?.errors,
                cardId: tree.properties?.cardId?.errors
            }
        }
    }
    
    const data = validatedFields.data

    try {

        const updatedCard = await prisma.card.update({
            where: {
                id: data.cardId,
                list: {
                    board: {
                        orgId
                    }
                }
            },
            data: {
                title: data.title,
            },
            include: {
                list: {
                    select: {
                        boardId: true
                    }
                }
            }
        })

        await createAuditLog({
            action: "UPDATE",
            entityType: "CARD",
            entityId: updatedCard.id,
            entityTitle: updatedCard.title
        })

        revalidatePath(`/board/${updatedCard.list.boardId}`)

        return { success: true, error: null, fieldErrors: {} } 
        
    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong", fieldErrors: {} }
    }
}

const updateCardDescFormSchema = z.object({
    description: z.string().min(1, "Title is required"),
    cardId: z.string({ error: "CardId is required" }),
})

type UpdateCardDescStateType = {
    success: boolean,
    error: string | null,
    fieldErrors: {
        description?: string[],
        cardId?: string[]
    }
}

const updateCardDesc = async (prevState: UpdateCardDescStateType, formData: FormData) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized", fieldErrors: {} }

    const description = formData.get("description") as string
    const cardId = formData.get("cardId") as string
    
    const validatedFields = updateCardDescFormSchema.safeParse({
        description,
        cardId
    })

    if(!validatedFields.success) {
        const tree = z.treeifyError(validatedFields.error)

        return { 
            success: false, 
            error: null,
            fieldErrors: {
                description: tree.properties?.description?.errors,
                cardId: tree.properties?.cardId?.errors
            }
        }
    }
    
    const data = validatedFields.data

    try {

        const updatedCard = await prisma.card.update({
            where: {
                id: data.cardId,
                list: {
                    board: {
                        orgId
                    }
                }
            },
            data: {
                description: data.description,
            },
            include: {
                list: {
                    select: {
                        boardId: true
                    }
                }
            }
        })

        revalidatePath(`/board/${updatedCard.list.boardId}`)

        return { success: true, error: null, fieldErrors: {} } 
        
    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong", fieldErrors: {} }
    }
}

const deleteCard = async (cardId: string) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized" }

    try {

        const card = await prisma.card.findUnique({
            where: {
                id: cardId,
                list: {
                    board: {
                        orgId
                    }
                }
            },
            include: {
                list: {
                    select: {
                        boardId: true
                    }
                }
            }
        })

        if(!card) return { success: false, error: "Card not found" }

        await prisma.card.delete({
            where: {
                id: cardId,
                list: {
                    board: {
                        orgId
                    }
                }
            }
        })

        revalidatePath(`/board/${card.list.boardId}`)

        return { success: true, error: null }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong" }
    }
}

const copyCard = async (cardId: string) => {

    const { userId, orgId } = await auth()

    if(!userId || !orgId) return { success: false, error: "Not authorized" }

    try {

        const card = await prisma.card.findUnique({
            where: {
                id: cardId,
                list: {
                    board: {
                        orgId
                    }
                }
            },
            include: {
                list: {
                    select: {
                        boardId: true
                    }
                }
            }
        })

        if(!card) return { success: false, error: "Card not found" }

        const lastCard = await prisma.card.findFirst({
            where: { listId: card.listId },
            orderBy: { order: "desc" },
            select: { order: true }
        })

        const newOrder = lastCard ? lastCard.order + 1 : 1

        await prisma.card.create({
            data: {
                title: `${card.title} - Copy`,
                listId: card.listId,
                order: newOrder,
                description: card.description
            }
        })

        revalidatePath(`/board/${card.list.boardId}`)

        return { success: true, error: null }

    } catch(error) {
        console.log(error)
        return { success: false, error: "Something went wrong" }
    }
}

export { createCard, orderCards, updateCardTitle, updateCardDesc, deleteCard, copyCard }