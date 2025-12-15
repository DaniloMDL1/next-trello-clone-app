"use client"

import CardDialog from "@/app/(platform)/(dashboard)/board/[boardId]/_components/CardDialog"
import { useEffect, useState } from "react"

const CardDialogProvider = () => {
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if(!isMounted) return null

    return (
        <>
            <CardDialog />
        </>
    )
}
export default CardDialogProvider