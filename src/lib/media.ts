import type { MediaItem } from "@/content/types";

/** True when an item points at a real file or embed (so it should be shown). */
export function hasMedia(item?: MediaItem | null): item is MediaItem {
  return Boolean(item && (item.src || item.poster || item.embed));
}

/** Keeps only items that point at real files or embeds. */
export function realMedia(items?: MediaItem[]): MediaItem[] {
  return (items ?? []).filter(hasMedia);
}
