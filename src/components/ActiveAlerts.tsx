import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { fetchActiveAlertEvents } from "@/lib/nezha-api";

function formatTime(value?: string): string {
	if (!value) return "";
	const d = new Date(value);
	return Number.isNaN(d.getTime())
		? value
		: d.toLocaleString(undefined, {
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "2-digit",
				minute: "2-digit",
			});
}

export default function ActiveAlerts() {
	const { t } = useTranslation();
	const { data } = useQuery({
		queryKey: ["active-alerts"],
		queryFn: () => fetchActiveAlertEvents(),
		refetchInterval: 30000,
		retry: false,
	});

	const alerts = data?.data ?? [];
	if (alerts.length === 0) return null;

	return (
		<Card className="mb-4 ring-1 ring-rose-500/60">
			<CardContent className="flex flex-col gap-2 px-4 py-3">
				<header className="flex items-center gap-2 text-rose-500">
					<ExclamationTriangleIcon className="size-4" />
					<span className="text-sm font-semibold">
						{t("alert.activeAlerts", { defaultValue: "Active Alerts" })}
					</span>
					<span className="text-xs font-medium opacity-70">
						({alerts.length})
					</span>
				</header>
				<ul className="flex flex-col gap-1.5">
					{alerts.map((alert) => (
						<li key={alert.id} className="flex flex-col gap-0.5 text-sm">
							<div className="flex items-center justify-between gap-2">
								<span className="font-medium">{alert.server_name || "—"}</span>
								<span className="text-xs opacity-60 whitespace-nowrap">
									{formatTime(alert.created_at)}
								</span>
							</div>
							<p className="text-xs opacity-70 break-words">
								{alert.message || alert.detail || "—"}
							</p>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
