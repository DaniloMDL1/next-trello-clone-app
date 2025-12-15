"use client"

import { Alert, AlertTitle } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Spinner } from "@/components/ui/spinner"
import { useCardDialogStore } from "@/hooks/useCardDialog"
import { CardWithListType } from "@/types/types"
import { skipToken, useQuery } from "@tanstack/react-query"
import axios from "axios"
import { AlertCircleIcon } from "lucide-react"
import CardDialogHeader from "./CardDialogHeader"
import CardDialogDesc from "./CardDialogDesc"
import CardDialogActions from "./CardDialogActions"
import { AuditLog as AuditLogType } from "@/lib/generated/prisma/client"
import Activity from "./Activity"

const fetchCard = async (cardId: string): Promise<CardWithListType> => {
    const response = await axios.get(`/api/cards/${cardId}`)
    return response.data
}

const fetchCardLogs = async (cardId: string): Promise<AuditLogType[]> => {
    const response = await axios.get(`/api/cards/${cardId}/logs`)
    return response.data
}

const CardDialog = () => {
    const { isOpen, onClose, cardId } = useCardDialogStore()

    const { data, isError, isPending } = useQuery({
        queryKey: ["cards", cardId],
        queryFn: cardId ? () => fetchCard(cardId) : skipToken
    })

    const { data: cardLogs, isError: isCardLogsError, isPending: isCardLogsPending } = useQuery({
        queryKey: ["cardLogs", cardId],
        queryFn: cardId ? () => fetchCardLogs(cardId) : skipToken
    })

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Card Details</DialogTitle>
                    <DialogDescription>
                        Update the card title, description and more.
                    </DialogDescription>
                </DialogHeader>

                <div>
                    {isPending && (
                        <div className="flex justify-center items-center">
                            <Spinner className="text-sky-700 size-8"/>
                        </div>
                    )}

                    {!isPending && isError && (
                        <div className="flex justify-center">
                            <div className="">
                                <Alert variant="destructive">
                                    <AlertCircleIcon />
                                    <AlertTitle>Failed to fetch card details</AlertTitle>
                                </Alert>
                            </div>
                        </div>
                    )}

                    {!isPending && !isError && data && (
                        <div className="space-y-4">
                            <CardDialogHeader card={data}/>
                            <CardDialogDesc card={data}/>
                            <CardDialogActions card={data}/>

                            {isCardLogsPending && (
                                <div className="flex justify-center items-center">
                                    <Spinner className="text-sky-700 size-8"/>
                                </div>
                            )}

                            {!isCardLogsPending && isError && (
                                <div className="flex justify-center">
                                    <div className="">
                                        <Alert variant="destructive">
                                            <AlertCircleIcon />
                                            <AlertTitle>Failed to fetch card's activity</AlertTitle>
                                        </Alert>
                                    </div>
                                </div>
                            )}

                            {!isCardLogsPending && !isError && cardLogs && cardLogs.length === 0 && (
                                <div className="flex justify-center">
                                    <p>No activity for this card</p>
                                </div>
                            )}

                            {!isCardLogsPending && !isError && cardLogs && cardLogs.length > 0 && (
                                <Activity logs={cardLogs}/>
                            )}
                        </div>
                    )}

                </div>
            </DialogContent>
        </Dialog>
    )
}
export default CardDialog