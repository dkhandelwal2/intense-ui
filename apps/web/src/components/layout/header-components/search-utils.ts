import {
  FALLBACK_ITEM_IDS,
  GROUP_ORDER,
  SEARCH_FILTERS,
  SEARCH_ITEMS,
  SEARCH_TOKENS,
} from "./search-data";
import type { HeaderSearchItem, SearchFilter, SearchGroup } from "./types";

export { FALLBACK_ITEM_IDS, SEARCH_FILTERS };

const RECENT_STORAGE_KEY = "intense-ui-recent-searches";
const MAX_RECENT_ITEMS = 3;

const MATCH_SCORE = {
  EXACT_TITLE: 100,
  PREFIX_TITLE: 80,
  WORD_START_TITLE: 65,
  SUBSTRING_TITLE: 50,
  SLUG: 40,
  CATEGORY: 25,
  DESCRIPTION: 15,
} as const;

export function buildSearchItems(): HeaderSearchItem[] {
  return SEARCH_ITEMS;
}

function getMatchScore(item: HeaderSearchItem, query: string): number {
  const tokens = SEARCH_TOKENS.get(item);
  const title = tokens ? tokens.title : item.title.toLowerCase();
  const slug = tokens ? tokens.slug : item.slug?.toLowerCase() ?? "";
  const category = tokens ? tokens.category : item.category.toLowerCase();
  const description = tokens ? tokens.description : item.description.toLowerCase();

  if (title === query) return MATCH_SCORE.EXACT_TITLE;
  if (title.startsWith(query)) return MATCH_SCORE.PREFIX_TITLE;
  if (title.includes(` ${query}`)) return MATCH_SCORE.WORD_START_TITLE;
  if (title.includes(query)) return MATCH_SCORE.SUBSTRING_TITLE;
  if (slug.includes(query)) return MATCH_SCORE.SLUG;
  if (category.includes(query)) return MATCH_SCORE.CATEGORY;
  if (description.includes(query)) return MATCH_SCORE.DESCRIPTION;
  return 0;
}

export function matchesFilter(item: HeaderSearchItem, filter: SearchFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Action") return item.category === "Action" || item.category === "Link";
  return item.category === filter;
}

export function filterAndRankSearchItems(
  items: HeaderSearchItem[],
  rawQuery: string,
  filter: SearchFilter
): HeaderSearchItem[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return filter === "All" ? items : items.filter((item) => matchesFilter(item, filter));
  }

  const scored: Array<{ item: HeaderSearchItem; score: number }> = [];
  for (const item of items) {
    if (!matchesFilter(item, filter)) continue;
    const score = getMatchScore(item, query);
    if (score > 0) scored.push({ item, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .map((entry) => entry.item);
}

function appendGroup(
  groups: SearchGroup[],
  flatItems: HeaderSearchItem[],
  label: string,
  items: HeaderSearchItem[],
  isRecent?: boolean
): void {
  if (items.length === 0) return;
  const entries = items.map((item) => {
    const flatIndex = flatItems.length;
    flatItems.push(item);
    return isRecent ? { item, flatIndex, isRecent } : { item, flatIndex };
  });
  groups.push({ label, items: entries });
}

export function buildSearchGroups(
  filteredItems: HeaderSearchItem[],
  recentItems: HeaderSearchItem[],
  fallbackItems: HeaderSearchItem[],
  showRecent: boolean
): { groups: SearchGroup[]; flatItems: HeaderSearchItem[]; isFallback: boolean } {
  const groups: SearchGroup[] = [];
  const flatItems: HeaderSearchItem[] = [];

  if (filteredItems.length === 0) {
    appendGroup(groups, flatItems, "Try instead", fallbackItems);
    return { groups, flatItems, isFallback: true };
  }

  const activeRecent = showRecent ? recentItems : [];
  appendGroup(groups, flatItems, "Recent", activeRecent, true);

  const recentIds = new Set(activeRecent.map((item) => item.id));
  const byGroup = new Map<HeaderSearchItem["group"], HeaderSearchItem[]>();

  for (const item of filteredItems) {
    if (recentIds.has(item.id)) continue;
    const list = byGroup.get(item.group);
    if (list) list.push(item);
    else byGroup.set(item.group, [item]);
  }

  for (const label of GROUP_ORDER) {
    const list = byGroup.get(label);
    if (list) appendGroup(groups, flatItems, label, list);
  }

  return { groups, flatItems, isFallback: false };
}

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadRecentSearchIds(): string[] {
  const storage = getStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((entry): entry is string => typeof entry === "string")
      .slice(0, MAX_RECENT_ITEMS);
  } catch {
    return [];
  }
}

export function saveRecentSearchIds(ids: string[]): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(RECENT_STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_RECENT_ITEMS)));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearRecentSearchIds(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(RECENT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
