"use client"

import { Accordion } from "@/components/ui/accordion"
import { useOrganization, useOrganizationList } from "@clerk/nextjs"
import { useLocalStorage } from "usehooks-ts"
import OrgAccordionItem, { OrganizationType } from "./OrgAccordionItem"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import SidebarSkeleton from "@/components/skeletons/SidebarSkeleton"

type Props = {
    storageKey?: string
}

const Sidebar = ({ storageKey = "desktop-sidebar" }: Props) => {
    const [expanded, setExpanded] = useLocalStorage<Record<string, any>>(storageKey, {})

    const { isLoaded: isLoadedList, userMemberships } = useOrganizationList({
        userMemberships: {
            infinite: true
        }
    })
    const { organization: activeOrganization, isLoaded: isLoadedOrg } = useOrganization()

    const defaultValues: string[] = Object.keys(expanded).reduce((acc: string[], key: string) => {
        if(expanded[key]) {
            acc.push(key)
        }

        return acc
    }, [])

    const handleExpand = (id: string) => {
        setExpanded((prev) => ({
            ...prev,
            [id]: !expanded[id]
        }))
    }

    if(!isLoadedList || !isLoadedOrg || userMemberships.isLoading) {
        return (
            <SidebarSkeleton />
        )
    }

    return (
        <div className="w-full">

            <div className="flex items-center justify-between gap-4 mb-2 px-1">
                <h3 className="text-lg font-medium">Workspaces</h3>
                <Button size={"icon"} className="hover:bg-neutral-500/10" variant={"ghost"} asChild>
                    <Link href={"/select-org"}>
                        <Plus className="size-4"/>
                    </Link>
                </Button>
            </div>

            <Accordion type="multiple" defaultValue={defaultValues}>
                {userMemberships.data.map(({ organization }) => (
                    <OrgAccordionItem 
                        key={organization.id}
                        organization={organization as OrganizationType}
                        isActive={activeOrganization?.id === organization.id}
                        isExpanded={expanded[organization.id]}
                        handleExpand={handleExpand}
                    />
                ))}
            </Accordion>

        </div>
    )
}
export default Sidebar