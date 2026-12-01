'use client'

import {Surface} from "@heroui/react";
import Link from "next/link";
import {Avatar} from "@heroui/react";
import {Tooltip} from "@heroui/react";
import {useEffect, useState} from "react";
import {apiFetch} from "@/lib/api";
import {Skeleton} from "@heroui/react";

export default function Header() {
    const [categories, setCategories] = useState(null);

    const getCategories = async () => {
        try{
            const response = await apiFetch(`/categories`);
            if (response.status === 200) {
                setCategories(response.data);
            }
        }
        catch {
        }
    }

    useEffect(() => {
        getCategories();
    }, []);

    return (
        <Surface
            className={"fixed w-full h-[var(--header-height)] backdrop-blur-md bg-background/70 top-0 left-0 flex items-center z-1000"}
            variant={"default"}
        >
            <div className={"pl-15 pr-15 w-full flex justify-between items-center"}>
                <nav className={"flex gap-4"}>
                    <Link href="/">
                        Главная
                    </Link>
                    <Tooltip delay={0}>
                        <Tooltip.Trigger>
                            <div>
                                Категории
                            </div>
                        </Tooltip.Trigger>
                        <Tooltip.Content className="w-[320px]">
                            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                                {
                                    categories &&
                                    categories.map(category => (
                                        <Link
                                            key={category.id}
                                            href={`/categories/${category.slug}`}
                                            className="whitespace-nowrap hover:text-primary"
                                        >
                                            {category.name}
                                        </Link>
                                    ))
                                }
                                {
                                    !categories &&
                                    Array.from({ length: 12 }).map((_, index) => (
                                        <Skeleton key={index} className="w-full h-4 rounded-md" />
                                    ))
                                }
                            </div>
                        </Tooltip.Content>
                    </Tooltip>

                    {/*<Link href="/about">*/}
                    {/*    Подробней*/}
                    {/*</Link>*/}
                </nav>
                <Tooltip delay={0}>
                    <Tooltip.Trigger>
                        <Avatar>
                            <Avatar.Image
                                alt="Blue"
                                src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
                            />
                            <Avatar.Fallback>B</Avatar.Fallback>
                        </Avatar>
                    </Tooltip.Trigger>
                    <Tooltip.Content>
                        В разработке...
                    </Tooltip.Content>
                </Tooltip>

            </div>


        </Surface>
    )
}