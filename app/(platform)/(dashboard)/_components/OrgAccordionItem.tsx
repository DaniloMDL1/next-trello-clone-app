"use client"

import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Activity, Layout, Settings } from "lucide-react"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"

export type OrganizationType = {
    id: string,
    name: string,
    slug: string,
    imageUrl: string
}

type Props = {
    organization: OrganizationType,
    isActive: boolean,
    isExpanded: boolean,
    handleExpand: (id: string) => void
}

const OrgAccordionItem = ({ organization, isActive, isExpanded, handleExpand }: Props) => {
    const pathname = usePathname()

    const router = useRouter()

    const routes = [
        {
            label: "Boards",
            icon: <Layout className="size-5"/>,
            href: `/organization/${organization.id}`
        },
        {
            label: "Activity",
            icon: <Activity className="size-5"/>,
            href: `/organization/${organization.id}/activity`
        },
        {
            label: "Settings",
            icon: <Settings className="size-5"/>,
            href: `/organization/${organization.id}/settings`
        },
    ]

    const handleClick = (href: string) => {
        router.push(href)
    }

    return (
        <AccordionItem value={organization.id}>
            <AccordionTrigger 
                onClick={() => handleExpand(organization.id)}
                className={cn("no-underline hover:no-underline hover:bg-neutral-500/10 hover:text-sky-700 rounded-lg p-2 transition-colors", isActive && !isExpanded && "bg-sky-500/10 text-sky-700")}
            >
                <div className="flex items-center gap-2">
                    <Image 
                        src={organization.imageUrl}
                        alt="Organization Image"
                        width={30}
                        height={30}
                        className="rounded-sm object-cover"
                    />
                    <span>
                        {organization.name}
                    </span>
                </div>
            </AccordionTrigger>
            <AccordionContent className="pt-1">
                {routes.map((route) => (
                    <Button key={route.label} onClick={() => handleClick(route.href)} className={cn("flex justify-start items-center gap-2 text-muted-foreground w-full hover:bg-neutral-500/10 hover:text-sky-700 mb-1", pathname === route.href && "bg-sky-500/10 text-sky-700")} variant={"ghost"}>
                        {route.icon}
                        <span>{route.label}</span>
                    </Button>
                ))}
            </AccordionContent>
        </AccordionItem>
    )
}
export default OrgAccordionItem