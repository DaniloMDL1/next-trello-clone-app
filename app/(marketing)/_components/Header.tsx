import Logo from "@/components/Logo"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const Header = () => {
    return (
        <div className="fixed top-0 w-full z-50 bg-background border-b shadow-md">
            <div className="h-16 flex justify-between items-center gap-4 px-4">

                <Logo />

                <div className="flex items-center gap-2">
                    <Button variant={"ghost"} asChild>
                        <Link href={"/sign-in"}>
                            Sign In
                        </Link>
                    </Button>

                    <Button asChild>
                        <Link href={"/sign-up"}>
                            Get Started Free
                        </Link>
                    </Button>
                </div>

            </div>
        </div>
    )
}
export default Header