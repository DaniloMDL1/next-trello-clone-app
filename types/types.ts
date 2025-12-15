import { List as ListType, Card as CardType } from "@/lib/generated/prisma/client"

export type ListWithCardsType = ListType & {
    cards: CardType[]
}

export type CardWithListType = CardType & {
    list: ListType
}