"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { useEffect, useState } from "react"
import Sidebar from "./Sidebar"
import { usePathname } from "next/navigation"

const MobileSidebar = () => {
    const [isMounted, setIsMounted] = useState(false)

    const pathname = usePathname()

    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    useEffect(() => {
        setIsOpen(false)
    }, [pathname])

    if(!isMounted) {
        return (
            <Button variant={"ghost"} size={"icon"} className="md:hidden">
                <Menu className="size-6 text-sky-700"/>
            </Button>
        )
    }

    return (
        <>
            <Button onClick={() => setIsOpen(true)} variant={"ghost"} size={"icon"} className="md:hidden">
                <Menu className="size-6 text-sky-700"/>
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetContent side="left">
                    <SheetHeader>
                        <SheetTitle>Your Workspaces</SheetTitle>
                        <SheetDescription>
                            Manage your organization and workspace settings
                        </SheetDescription>
                    </SheetHeader>

                    <div className="p-2">
                        <Sidebar storageKey="mobile-sidebar"/>
                    </div>

                </SheetContent>
            </Sheet>
        </>
    )
}
export default MobileSidebar