"use client"

import { useOrganizationList } from "@clerk/nextjs"
import { useParams } from "next/navigation"
import { useEffect } from "react"

const OrgControl = () => {
    const { setActive } = useOrganizationList()

    const params = useParams()
    
    useEffect(() => {
        if(!setActive) return

        setActive({
            organization: params.organizationId as string
        })

    }, [setActive, params.organizationId])

    return null
}
export default OrgControl