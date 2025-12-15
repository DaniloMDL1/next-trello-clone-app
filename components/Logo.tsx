import Image from "next/image"
import Link from "next/link"

const Logo = () => {
    return (
        <Link href={"/"}>
            <div className="flex items-center gap-2 hover:opacity-70 transition-all">
                <Image 
                    src={"/logo.svg"}
                    alt="Logo Image"
                    width={30}
                    height={30}
                />
                <h2 className="text-lg font-medium">
                    Boardflow
                </h2>
            </div>
        </Link>
    )
}
export default Logo