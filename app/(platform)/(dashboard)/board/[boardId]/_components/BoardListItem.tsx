"use client"

import { ListWithCardsType } from "@/types/types"
import BoardListHeader from "./BoardListHeader"
import CardForm from "./CardForm"
import BoardCardItem from "./BoardCardItem"
import { Draggable, Droppable } from "@hello-pangea/dnd"

type Props = {
    list: ListWithCardsType,
    index: number
}

const BoardListItem = ({ list, index }: Props) => {
    return (
        <Draggable draggableId={list.id} index={index}>
            {(provided) => (
                <div {...provided.draggableProps} ref={provided.innerRef} className="shrink-0 h-full w-67.5 select-none">
                    <div {...provided.dragHandleProps} className="w-full rounded-md py-2 bg-neutral-100">
                        <BoardListHeader list={list}/>

                        <Droppable droppableId={list.id} type="card">
                            {(provided) => (
                                <div {...provided.droppableProps} ref={provided.innerRef} className="flex flex-col gap-2 px-1 py-2">
                                    {list.cards.map((card, index) => (
                                        <BoardCardItem 
                                            key={card.id}
                                            card={card}
                                            index={index}
                                        />
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>

                        <div className="px-2">
                            <CardForm 
                                listId={list.id}
                            />
                        </div>
                    </div>
                </div>
            )}
        </Draggable>
    )
}
export default BoardListItem