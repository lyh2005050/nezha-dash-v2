import {
	ArrowDownIcon,
	ArrowsUpDownIcon,
	ArrowUpIcon,
	ChartBarSquareIcon,
	MapIcon,
	ViewColumnsIcon,
} from "@heroicons/react/20/solid";
import { useTranslation } from "react-i18next";
import GroupSwitch from "@/components/GroupSwitch";
import { SORT_TYPES, type SortContextType } from "@/context/sort-context";
import { cn } from "@/lib/utils";
import type { useServerPreferences } from "./use-server-preferences";

type Props = ReturnType<typeof useServerPreferences> &
	SortContextType & {
		hasServers: boolean;
		hasServices: boolean;
		groupTabs: string[];
		customBackgroundImage: string | undefined;
	};

export function ServerControls({
	hasServers,
	hasServices,
	groupTabs,
	customBackgroundImage,
	showMap,
	showServices,
	inline,
	currentGroup,
	handleTagChange,
	toggleMap,
	toggleServices,
	toggleInline,
	sortType,
	sortOrder,
	setSortType,
	setSortOrder,
}: Props) {
	const { t } = useTranslation();
	return (
		<div
			hidden={!hasServers}
			className="flex mt-6 items-center justify-between gap-2 server-overview-controls"
		>
			<section className="flex items-center gap-2 w-full overflow-hidden">
				<button
					onClick={toggleMap}
					className={cn(
						"inset-shadow-2xs inset-shadow-white/20 flex cursor-pointer flex-col items-center gap-0 rounded-[50px] bg-accent p-2.5 text-primary transition-all dark:bg-primary dark:text-primary",
						{
							"inset-shadow-black/20 bg-primary text-white dark:bg-accent dark:text-primary":
								showMap === "1",
						},
						{
							"bg-opacity-70 dark:bg-opacity-70": customBackgroundImage,
						},
					)}
				>
					<MapIcon className="size-[13px]" />
				</button>
				{hasServices && (
					<button
						onClick={toggleServices}
						className={cn(
							"inset-shadow-2xs inset-shadow-white/20 flex cursor-pointer flex-col items-center gap-0 rounded-[50px] bg-accent p-2.5 text-primary transition-all dark:bg-primary dark:text-primary",
							{
								"inset-shadow-black/20 bg-primary text-white dark:bg-accent dark:text-primary":
									showServices === "1",
							},
							{
								"bg-opacity-70 dark:bg-opacity-70": customBackgroundImage,
							},
						)}
					>
						<ChartBarSquareIcon className="size-[13px]" />
					</button>
				)}
				<button
					onClick={toggleInline}
					className={cn(
						"inset-shadow-2xs inset-shadow-white/20 flex cursor-pointer flex-col items-center gap-0 rounded-[50px] bg-accent p-2.5 text-primary transition-all dark:bg-primary dark:text-primary",
						{
							"inset-shadow-black/20 bg-primary text-white dark:bg-accent dark:text-primary":
								inline === "1",
						},
						{
							"bg-opacity-70 dark:bg-opacity-70": customBackgroundImage,
						},
					)}
				>
					<ViewColumnsIcon className="size-[13px]" />
				</button>
				<GroupSwitch
					tabs={groupTabs}
					currentTab={currentGroup}
					setCurrentTab={handleTagChange}
				/>
			</section>
			<div
				className={cn(
					"flex h-8 items-center rounded-full border border-border bg-primary text-sm text-muted-foreground shadow-xs transition-all dark:border-border dark:bg-primary dark:text-primary dark:shadow-none shrink-0",
					{
						"dark:border-border/80 dark:bg-primary/80 bg-card/75":
							customBackgroundImage,
					},
					{
						" text-primary  dark:text-primary": sortType !== "default",
					},
				)}
			>
				<button
					aria-label="Toggle sort direction"
					onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
					disabled={sortType === "default"}
					className="flex h-full cursor-pointer items-center gap-1.5 px-3 disabled:cursor-not-allowed disabled:opacity-40"
				>
					<div className="text-foreground dark:text-primary">
						{sortOrder === "asc" && sortType !== "default" ? (
							<ArrowUpIcon className="size-3.5 shrink-0" />
						) : sortOrder === "desc" && sortType !== "default" ? (
							<ArrowDownIcon className="size-3.5 shrink-0" />
						) : (
							<ArrowsUpDownIcon className="size-3.5 shrink-0" />
						)}
					</div>

					<span className="font-medium text-foreground dark:text-primary">
						{t("sort.label")}
					</span>
				</button>
				<span className="text-primary dark:text-muted-foreground mb-0.5">
					|
				</span>
				<span className="relative ml-2 mr-3.25 inline-flex items-center">
					<span
						className="pointer-events-none select-none opacity-0 text-sm font-medium whitespace-nowrap"
						aria-hidden
					>
						{t(`sort.types.${sortType.replace(/ /g, "_")}`)}
					</span>
					<select
						aria-label="Sort metric"
						value={sortType}
						onChange={(e) => {
							const val = e.target.value as typeof sortType;
							setSortType(val);
							if (val === "default") setSortOrder("desc");
						}}
						className="absolute inset-0 cursor-pointer appearance-none bg-transparent text-sm font-medium outline-none"
					>
						{SORT_TYPES.map((type) => (
							<option key={type} value={type}>
								{t(`sort.types.${type.replace(/ /g, "_")}`)}
							</option>
						))}
					</select>
				</span>
			</div>
		</div>
	);
}
