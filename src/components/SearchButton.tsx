import { useRuntimeConfig } from "@/lib/runtime-config";

("use client");

import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import { useTranslation } from "react-i18next";
import { useCommand } from "@/hooks/use-command";
import { cn } from "@/lib/utils";

import { Button } from "./ui/button";

export function SearchButton() {
	const { t } = useTranslation();
	const { openCommand } = useCommand();

	const { backgroundImage: customBackgroundImage } = useRuntimeConfig();

	return (
		<Button
			variant="outline"
			size="sm"
			className={cn("rounded-full px-[9px] bg-card dark:bg-card", {
				"bg-card/70 dark:bg-card/70": customBackgroundImage,
			})}
			onClick={openCommand}
			title={t("Search")}
		>
			<MagnifyingGlassIcon className="size-4" />
			<span className="sr-only">{t("Search")}</span>
		</Button>
	);
}
