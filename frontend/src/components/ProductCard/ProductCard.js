import {Surface} from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import {Button} from "@heroui/react";
import {Skeleton} from "@heroui/react";

export default function ProductCard ({name, image, price, category}){

    return (
        <Surface
            variant="secondary"
            className="w-[280px] h-[370px] overflow-hidden rounded-xl"
        >
            <Link href="#" className="block">
                <div className="relative h-[220px] w-full bg-default-100">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-contain p-4"
                        sizes="280px"
                    />
                </div>
            </Link>

            <div className="flex flex-col gap-3 p-4">
                <span className="text-xs text-default-500">
                    {category?.name}
                </span>

                <h3 className="line-clamp-2 min-h-10 text-sm font-medium">
                    {name}
                </h3>

                <div className="flex items-center justify-between gap-3">
                    <span className="text-xl font-bold">
                        {Number(price).toLocaleString("ru-RU")} ₽
                    </span>

                    <Button color="primary" size="sm">
                        В корзину
                    </Button>
                </div>
            </div>
        </Surface>
    )
}

export function ProductCardSkeleton (){

    return (
        <Surface
            variant="secondary"
            className="w-[280px] h-[370px] overflow-hidden rounded-xl"
        >
            <Skeleton className={"h-full w-full"}/>
        </Surface>
    )
}