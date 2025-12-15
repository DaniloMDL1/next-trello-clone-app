"use client"

import OrgInfoSkeleton from "@/components/skeletons/OrgInfoSkeleton"
import { useOrganization } from "@clerk/nextjs"
import { CreditCard } from "lucide-react"
import Image from "next/image"

const OrgInfo = () => {

    const { organization, isLoaded } = useOrganization()

    if(!isLoaded) {
        return (
            <OrgInfoSkeleton />
        )
    }

    return (
        <div className="flex gap-2">
            <Image 
                src={organization?.imageUrl!}
                alt="Organization Image"
                width={55}
                height={55}
                className="rounded-md object-cover"
                loading="eager"
            />

            <div className="flex flex-col">
                <h3 className="text-lg font-medium">{organization?.name}</h3>

                <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <CreditCard className="size-6"/>
                    <span className="font-medium">Free</span>
                </div>
            </div>

        </div>
    )
}
export default OrgInfo