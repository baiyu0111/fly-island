import { useEffect, useState } from "react";
import { usePlugins, type PluginNotification } from "../plugins";
import type { MessagePreview } from "./messagePreview";

type OwnedNotification = PluginNotification & { pluginId: string };
function usePluginNotifications(): OwnedNotification[] {
  const snapshot = usePlugins();
  return Object.entries(snapshot.live).flatMap(([id, live]) => snapshot.registry.installed[id]?.enabled && live.status === "running" ? live.notifications.map((n) => ({ ...n, pluginId: id })) : []).sort((a, b) => b.receivedAt - a.receivedAt);
}
export function usePluginPreview(enabled: boolean, seconds = 8): MessagePreview | null {
  const newest = usePluginNotifications()[0];
  const timestamp = newest?.receivedAt ?? 0;
  const duration = newest?.icon === "bell" ? 5000 : seconds * 1000;
  const [expired, setExpired] = useState(0);
  useEffect(() => {
    if (timestamp <= 0) return;
    const timer = window.setTimeout(() => setExpired(timestamp), Math.max(0, timestamp + duration - Date.now()));
    return () => window.clearTimeout(timer);
  }, [duration, timestamp]);
  return enabled && newest && timestamp > expired && timestamp > Date.now() - duration ? {
    source: "plugin", title: newest.title || newest.appName, body: newest.body, receivedAt: timestamp,
    pluginIcon: newest.icon, pluginAction: newest.action ? { id: newest.pluginId, action: newest.action } : undefined,
  } : null;
}
