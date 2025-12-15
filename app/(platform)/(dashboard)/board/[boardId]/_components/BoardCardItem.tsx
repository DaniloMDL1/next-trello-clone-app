"use client"

import { useCardDialogStore } from "@/hooks/useCardDialog"
import { Card as CardType } from "@/lib/generated/prisma/client"
import { Draggable } from "@hello-pangea/dnd"

type Props = {
    card: CardType,
    index: number
}

const BoardCardItem = ({ card, index }: Props) => {
    const { onOpen } = useCardDialogStore()

    return (
        <Draggable draggableId={card.id} index={index}>
            {(provided) => (
                <div 
                    {...provided.draggableProps} 
                    {...provided.dragHandleProps} 
                    ref={provided.innerRef} 
                    onClick={() => onOpen(card.id)}
                    role="button" 
                    className="font-medium text-neutral-800 border-2 p-2 rounded-sm border-transparent hover:border-black/30 cursor-pointer truncate transition-all shadow-md bg-white"
                >
                    {card.title}
                </div>
            )}
        </Draggable>
    )
}
export default BoardCardItem