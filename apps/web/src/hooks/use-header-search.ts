"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import type {
  HeaderSearchItem,
  SearchFilter,
  UseHeaderSearchOptions,
} from "@/components/layout/header-components/types";
import {
  FALLBACK_ITEM_IDS,
  SEARCH_FILTERS,
  buildSearchGroups,
  buildSearchItems,
  clearRecentSearchIds,
  filterAndRankSearchItems,
  loadRecentSearchIds,
  matchesFilter,
  saveRecentSearchIds,
} from "@/components/layout/header-components/search-utils";

export type { HeaderSearchItem, SearchFilter, UseHeaderSearchOptions };

export function useHeaderSearch({
  isOpen,
  onOpen,
  onClose,
  onNavigate,
}: UseHeaderSearchOptions) {
  const pathname = usePathname() ?? "/";
  const searchInputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<SearchFilter>("All");
  const [selectedSearchIndex, setSelectedSearchIndex] = useState(0);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const searchItems = useMemo(() => buildSearchItems(), []);

  const itemsById = useMemo(() => {
    const map = new Map<string, HeaderSearchItem>();
    for (const item of searchItems) {
      map.set(item.id, item);
    }
    return map;
  }, [searchItems]);

  const fallbackItems = useMemo(() => {
    const list: HeaderSearchItem[] = [];
    for (const id of FALLBACK_ITEM_IDS) {
      const found = itemsById.get(id);
      if (found) list.push(found);
    }
    return list;
  }, [itemsById]);

  const filterCounts = useMemo(() => {
    const counts: Record<SearchFilter, number> = {
      All: 0,
      Component: 0,
      Guide: 0,
      Page: 0,
      Action: 0,
    };
    const query = searchQuery.trim();
    for (const filter of SEARCH_FILTERS) {
      if (!query) {
        counts[filter.value] = searchItems.filter((item) =>
          matchesFilter(item, filter.value)
        ).length;
      } else {
        counts[filter.value] = filterAndRankSearchItems(
          searchItems,
          query,
          filter.value
        ).length;
      }
    }
    return counts;
  }, [searchItems, searchQuery]);

  const filteredSearchItems = useMemo(
    () => filterAndRankSearchItems(searchItems, searchQuery, activeFilter),
    [searchItems, searchQuery, activeFilter]
  );

  const recentItems = useMemo(() => {
    const list: HeaderSearchItem[] = [];
    for (const id of recentIds) {
      const found = itemsById.get(id);
      if (found) list.push(found);
    }
    return list;
  }, [recentIds, itemsById]);

  const showRecent = !searchQuery.trim() && activeFilter === "All";

  const { groups, flatItems, isFallback } = useMemo(
    () => buildSearchGroups(filteredSearchItems, recentItems, fallbackItems, showRecent),
    [filteredSearchItems, recentItems, fallbackItems, showRecent]
  );

  const activeItem = flatItems[selectedSearchIndex] ?? flatItems[0] ?? null;

  const handleCopy = useCallback((text: string, id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
        // Ignore clipboard denial
      });
    }
    setCopiedId(id);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
      copyTimerRef.current = null;
    }, 1800);
  }, []);

  const cycleFilter = useCallback((direction: 1 | -1 = 1) => {
    setActiveFilter((prev) => {
      const idx = SEARCH_FILTERS.findIndex((f) => f.value === prev);
      const nextIdx = (idx + direction + SEARCH_FILTERS.length) % SEARCH_FILTERS.length;
      return SEARCH_FILTERS[nextIdx]?.value ?? "All";
    });
  }, []);

  const handleSelectItem = useCallback(
    (item: HeaderSearchItem) => {
      setRecentIds((prev) => {
        const next = [item.id, ...prev.filter((id) => id !== item.id)].slice(0, 3);
        saveRecentSearchIds(next);
        return next;
      });

      if (item.category === "Action" && item.copyText) {
        handleCopy(item.copyText, item.id);
        return;
      }

      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
        onClose();
        return;
      }

      onNavigate(item.href);
    },
    [handleCopy, onClose, onNavigate]
  );

  const handleClearRecent = useCallback(() => {
    setRecentIds([]);
    clearRecentSearchIds();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setRecentIds(loadRecentSearchIds());
    setSelectedSearchIndex(0);
    setCopiedId(null);
  }, [isOpen]);

  useEffect(() => {
    setSelectedSearchIndex(0);
  }, [searchQuery, activeFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const node = itemRefs.current[selectedSearchIndex];
    if (!node) return;
    const container = node.closest('[role="listbox"]') as HTMLElement | null;
    if (!container) {
      node.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
      return;
    }

    const padding = 10;
    const nodeRect = node.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    if (nodeRect.top < containerRect.top + padding) {
      container.scrollTop = Math.max(
        0,
        container.scrollTop - (containerRect.top + padding - nodeRect.top)
      );
    } else if (nodeRect.bottom > containerRect.bottom - padding) {
      container.scrollTop =
        container.scrollTop + (nodeRect.bottom - (containerRect.bottom - padding));
    }
  }, [selectedSearchIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else if (onOpen) {
          setSearchQuery("");
          setActiveFilter("All");
          onOpen();
        }
        return;
      }

      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        e.preventDefault();
        cycleFilter(e.shiftKey ? -1 : 1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedSearchIndex((prev) =>
          flatItems.length > 0 ? (prev + 1) % flatItems.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedSearchIndex((prev) =>
          flatItems.length > 0 ? (prev - 1 + flatItems.length) % flatItems.length : 0
        );
      } else if (e.key === "Enter") {
        const selected = flatItems[selectedSearchIndex];
        if (!selected) return;
        e.preventDefault();
        handleSelectItem(selected);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onOpen, onClose, cycleFilter, flatItems, selectedSearchIndex, handleSelectItem]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 40);
    return () => clearTimeout(timer);
  }, [isOpen]);

  return {
    pathname,
    searchInputRef,
    itemRefs,
    searchQuery,
    setSearchQuery,
    activeFilter,
    cycleFilter,
    filterCounts,
    selectedSearchIndex,
    setSelectedSearchIndex,
    groups,
    flatItems,
    isFallback,
    activeItem,
    copiedId,
    handleCopy,
    handleSelectItem,
    handleClearRecent,
  };
}
