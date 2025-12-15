"use client"

import { unsplash } from "@/lib/unsplash"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Skeleton } from "../ui/skeleton"
import Link from "next/link"
import { Check } from "lucide-react"
import { defaultBoardImages } from "@/constants/boardImages"

type Props = {
    onChange: (image: string) => void,
    value: string
}

const BoardImagePicker = ({ onChange, value }: Props) => {
    const [boardImages, setBoardImages] = useState<Array<Record<string, any>>>([])
    const [isPending, setIsPending] = useState(true)

    useEffect(() => {
        const fetchBoardImages = async () => {
            try {
                const result = await unsplash.photos.getRandom({
                    collectionIds: ["317099"],
                    count: 9
                })

                if(result && result.response) {
                    const randomBoardImages = (result.response as Array<Record<string, any>>)

                    setBoardImages(randomBoardImages)
                }

            } catch(error) {
                console.log(error)
                setBoardImages(defaultBoardImages)
            } finally {
                setIsPending(false)
            }

        }

        fetchBoardImages()

    }, [])

    if(isPending) {
        return (
            <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, index) => (
                    <Skeleton key={index} className="aspect-video"/>
                ))}
            </div>
        )
    }

    const handleClick = (image: Record<string, any>) => {
        onChange(`${image.id}|${image.urls.full}|${image.urls.thumb}|${image.user.name}|${image.links.html}`)
    }

    const selectedImageId = value.split("|")[0] || ""

    return (
        <div className="grid grid-cols-3 gap-2">
            {boardImages.map((image) => (
                <div onClick={() => handleClick(image)} role="button" key={image.id} className="relative aspect-video cursor-pointer hover:opacity-75 transition-all group overflow-hidden">
                    <Image 
                        src={image.urls.thumb}
                        alt="Board Image"
                        fill
                        sizes="10vw"
                        className="object-cover rounded-sm"
                        loading="eager"
                    />

                    {selectedImageId === image.id && (
                        <div className="absolute w-full h-full flex justify-center items-center bg-black/20">
                            <Check className="size-4 text-white"/>
                        </div>
                    )}

                    <Link target="_blank" href={image.links.html} className="absolute w-full bottom-0 truncate opacity-0 group-hover:opacity-100 transition-all hover:underline bg-black/50 text-xs text-white p-1">
                        {image.user.name}
                    </Link>
                </div>
            ))}
        </div>
    )
}
export default BoardImagePicker