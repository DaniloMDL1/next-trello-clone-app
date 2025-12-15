"use client"

import { ListWithCardsType } from "@/types/types"
import BoardListItem from "./BoardListItem"
import ListForm from "./ListForm"
import { useEffect, useState } from "react"
import { DragDropContext, Droppable } from "@hello-pangea/dnd"
import { Card as CardType, List as ListType } from "@/lib/generated/prisma/client"
import { orderLists } from "@/actions/listActions"
import { toast } from "sonner"
import { orderCards } from "@/actions/cardActions"

type Props = {
    boardLists: ListWithCardsType[],
    boardId: string
}

const reorder = <T,>(list: T[], startIndex: number, endIndex: number) => {
    const result = Array.from(list)

    const [removed] = result.splice(startIndex, 1)

    result.splice(endIndex, 0, removed)

    return result
}

const BoardListContainer = ({ boardLists, boardId }: Props) => {
    const [lists, setLists] = useState(boardLists)

    const orderListsAction = async (lists: ListType[]) => {
        const response = await orderLists(lists, boardId)

        if(response.success) {
            toast.success("List reordered")

        } else {
            toast.error(response.error)
        }
    }

    const orderCardsAction = async (cards: CardType[]) => {
        const response = await orderCards(cards, boardId)

        if(response.success) {
            toast.success("Card reordered")

        } else {
            toast.error(response.error)
        }
    }

    useEffect(() => {
        setLists(boardLists)
    }, [boardLists])

    const handleDragEnd = (result: any) => {
        const { source, destination, type } = result

        if(!destination) return

        if(destination.droppableId === source.droppableId && destination.index === source.index) return

        if(type === "list") {
            const reorderedLists = reorder(lists, source.index, destination.index).map((list, index) => ({
                ...list,
                order: index
            }))

            setLists(reorderedLists)
            orderListsAction(reorderedLists)
        }

        if(type === "card") {
            const orderedLists = [...lists]

            const sourceList = orderedLists.find((list) => list.id === source.droppableId)
            const destinationList = orderedLists.find((list) => list.id === destination.droppableId)

            if(!sourceList || !destinationList) return

            if(!sourceList.cards) {
                sourceList.cards = []
            }

            if(!destinationList.cards) {
                destinationList.cards = []
            }

            if(source.droppableId === destination.droppableId) {
                const reorderedCards = reorder(sourceList.cards, source.index, destination.index)

                reorderedCards.forEach((card, index) => {
                    card.order = index
                })

                sourceList.cards = reorderedCards

                setLists(orderedLists)
                orderCardsAction(reorderedCards)

            } else {
                const [removed] = sourceList.cards.splice(source.index, 1)

                removed.listId = destination.droppableId

                destinationList.cards.splice(destination.index, 0, removed)

                sourceList.cards.forEach((card, index) => {
                    card.order = index
                })

                destinationList.cards.forEach((card, index) => {
                    card.order = index
                })

                setLists(orderedLists)
                orderCardsAction(destinationList.cards)
            }

        }

    }

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="lists" type="list" direction="horizontal">
                {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="h-full flex gap-4">
                        {lists.map((list, index) => (
                            <BoardListItem 
                                key={list.id}
                                list={list}
                                index={index}
                            />
                        ))}
                        {provided.placeholder}

                        <ListForm />
                    </div>
                )}
            </Droppable>
        </DragDropContext>
    )
}
export default BoardListContainer