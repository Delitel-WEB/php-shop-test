import {Surface} from "@heroui/react";
import Link from "next/link";
import {Avatar} from "@heroui/react";
import {Tooltip} from "@heroui/react";

export default function Header() {

    return (
        <Surface
            className={"fixed w-full h-[var(--header-height)] backdrop-blur-md bg-background/70 top-0 left-0 flex items-center"}
            variant={"default"}
        >
            <div className={"pl-15 pr-15 w-full flex justify-between items-center"}>
                <nav className={"flex gap-4"}>
                    <Link href="/">
                        Главная
                    </Link>
                    <Link href="/">
                        Категории
                    </Link>
                    <Link href="/about">
                        Подробней
                    </Link>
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