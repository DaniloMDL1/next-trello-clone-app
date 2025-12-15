import Logo from "@/components/Logo"
import { Button } from "@/components/ui/button"
import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"
import { Plus } from "lucide-react"
import MobileSidebar from "./MobileSidebar"
import BoardFormPopover from "@/components/form/BoardFormPopover"

const Header = () => {
    return (
        <div className="fixed top-0 w-full z-50 bg-background border-b shadow-md">
            <div className="h-16 flex items-center justify-between gap-4 px-4">

                <div className="flex items-center gap-4">
                    <div className="max-md:hidden">
                        <Logo />
                    </div>

                    <MobileSidebar />

                    <BoardFormPopover sideOffset={10}>
                        <Button variant={"primary"} className="max-md:hidden">
                            Create
                        </Button>
                    </BoardFormPopover>

                    <BoardFormPopover sideOffset={40}>
                        <Button variant={"primary"} className="md:hidden" size={"sm"}>
                            <Plus className="size-6"/>
                        </Button>
                    </BoardFormPopover>
                </div>

                <div className="flex items-center gap-4">
                    <OrganizationSwitcher 
                        afterLeaveOrganizationUrl="/select-org"
                        afterCreateOrganizationUrl={"/organization/:id"}
                        afterSelectOrganizationUrl={"/organization/:id"}
                        hidePersonal
                    />

                    <UserButton appearance={{ elements: { avatarBox: { width: "35px", height: "35px"}}}}/>
                </div>

            </div>
        </div>
    )
}
export default Header