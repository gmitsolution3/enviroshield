"use client";

import type { ButtonColor } from "@/components/Button";
import { Building2, ChevronLeft, ChevronRight } from "lucide-react";
import type { RefObject } from "react";

export interface ServiceTabTheme {
  buttonColor: ButtonColor;
  activeTab: string;
  activeIcon: string;
  idleIcon: string;
  idleNumber: string;
  idleHover: string;
  ring: string;
  categoryPill: string;
  accentText: string;
  specHover: string;
  linkHover: string;
  topPillBg: string;
  photoFrameBorder: string;
  loupeBorder: string;
}

export const SERVICE_TAB_THEMES: ServiceTabTheme[] = [
  {
    buttonColor: "cyan",
    activeTab: "border border-paint-cyan/35 bg-paint-cyan/15 text-navy shadow-sm shadow-paint-cyan/15",
    activeIcon: "bg-paint-cyan text-white shadow-xs",
    idleIcon: "bg-paint-cyan/12 text-paint-cyan",
    idleNumber: "text-paint-cyan",
    idleHover: "hover:bg-paint-cyan/[0.06] hover:text-navy",
    ring: "focus-visible:ring-paint-cyan",
    categoryPill: "border-paint-cyan/25 bg-paint-cyan/8 text-paint-cyan",
    accentText: "text-paint-cyan",
    specHover: "hover:border-paint-cyan/35",
    linkHover: "hover:text-paint-cyan",
    topPillBg: "bg-paint-cyan/90",
    photoFrameBorder: "border-paint-cyan/25",
    loupeBorder: "border-paint-cyan/50",
  },
  {
    buttonColor: "sky",
    activeTab: "border border-paint-sky/35 bg-paint-sky/15 text-navy shadow-sm shadow-paint-sky/15",
    activeIcon: "bg-paint-sky text-white shadow-xs",
    idleIcon: "bg-paint-sky/12 text-paint-sky",
    idleNumber: "text-paint-sky",
    idleHover: "hover:bg-paint-sky/[0.06] hover:text-navy",
    ring: "focus-visible:ring-paint-sky",
    categoryPill: "border-paint-sky/25 bg-paint-sky/8 text-paint-sky",
    accentText: "text-paint-sky",
    specHover: "hover:border-paint-sky/35",
    linkHover: "hover:text-paint-sky",
    topPillBg: "bg-paint-sky/90",
    photoFrameBorder: "border-paint-sky/25",
    loupeBorder: "border-paint-sky/50",
  },
  {
    buttonColor: "purple",
    activeTab: "border border-paint-purple/35 bg-paint-purple/15 text-navy shadow-sm shadow-paint-purple/15",
    activeIcon: "bg-paint-purple text-white shadow-xs",
    idleIcon: "bg-paint-purple/12 text-paint-purple",
    idleNumber: "text-paint-purple",
    idleHover: "hover:bg-paint-purple/[0.06] hover:text-navy",
    ring: "focus-visible:ring-paint-purple",
    categoryPill: "border-paint-purple/25 bg-paint-purple/8 text-paint-purple",
    accentText: "text-paint-purple",
    specHover: "hover:border-paint-purple/35",
    linkHover: "hover:text-paint-purple",
    topPillBg: "bg-paint-purple/90",
    photoFrameBorder: "border-paint-purple/25",
    loupeBorder: "border-paint-purple/50",
  },
  {
    buttonColor: "green",
    activeTab: "border border-paint-green/35 bg-paint-green/15 text-navy shadow-sm shadow-paint-green/15",
    activeIcon: "bg-paint-green text-white shadow-xs",
    idleIcon: "bg-paint-green/12 text-paint-green",
    idleNumber: "text-paint-green",
    idleHover: "hover:bg-paint-green/[0.06] hover:text-navy",
    ring: "focus-visible:ring-paint-green",
    categoryPill: "border-paint-green/25 bg-paint-green/8 text-paint-green",
    accentText: "text-paint-green",
    specHover: "hover:border-paint-green/35",
    linkHover: "hover:text-paint-green",
    topPillBg: "bg-paint-green/90",
    photoFrameBorder: "border-paint-green/25",
    loupeBorder: "border-paint-green/50",
  },
  {
    buttonColor: "orange",
    activeTab: "border border-paint-orange/35 bg-paint-orange/15 text-navy shadow-sm shadow-paint-orange/15",
    activeIcon: "bg-paint-orange text-white shadow-xs",
    idleIcon: "bg-paint-orange/12 text-paint-orange",
    idleNumber: "text-paint-orange",
    idleHover: "hover:bg-paint-orange/[0.06] hover:text-navy",
    ring: "focus-visible:ring-paint-orange",
    categoryPill: "border-paint-orange/25 bg-paint-orange/8 text-paint-orange",
    accentText: "text-paint-orange",
    specHover: "hover:border-paint-orange/35",
    linkHover: "hover:text-paint-orange",
    topPillBg: "bg-paint-orange/90",
    photoFrameBorder: "border-paint-orange/25",
    loupeBorder: "border-paint-orange/50",
  },
  {
    buttonColor: "slate",
    activeTab: "border border-paint-slate/35 bg-paint-slate/15 text-navy shadow-sm shadow-paint-slate/15",
    activeIcon: "bg-paint-slate text-white shadow-xs",
    idleIcon: "bg-paint-slate/12 text-paint-slate",
    idleNumber: "text-paint-slate",
    idleHover: "hover:bg-paint-slate/[0.06] hover:text-navy",
    ring: "focus-visible:ring-paint-slate",
    categoryPill: "border-paint-slate/25 bg-paint-slate/8 text-paint-slate",
    accentText: "text-paint-slate",
    specHover: "hover:border-paint-slate/35",
    linkHover: "hover:text-paint-slate",
    topPillBg: "bg-paint-slate/90",
    photoFrameBorder: "border-paint-slate/25",
    loupeBorder: "border-paint-slate/50",
  },
  {
    buttonColor: "blue",
    activeTab: "border border-blue/35 bg-blue/15 text-navy shadow-sm shadow-blue/15",
    activeIcon: "bg-blue text-white shadow-xs",
    idleIcon: "bg-blue/12 text-blue",
    idleNumber: "text-blue",
    idleHover: "hover:bg-blue/[0.06] hover:text-navy",
    ring: "focus-visible:ring-blue",
    categoryPill: "border-blue/20 bg-blue/5 text-blue",
    accentText: "text-blue",
    specHover: "hover:border-blue/30",
    linkHover: "hover:text-blue",
    topPillBg: "bg-navy/80",
    photoFrameBorder: "border-slate-200/80",
    loupeBorder: "border-paste/60",
  },
];

export interface ServiceTabNavItem {
  id: string;
  number: string;
  tabLabel: string;
  tabSublabel: string;
  icon: typeof Building2;
}

interface ServiceTabsNavigatorProps {
  items: ServiceTabNavItem[];
  activeId?: string;
  tabsTrackRef: RefObject<HTMLDivElement | null>;
  onSelectIndex: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ServiceTabsNavigator({
  items,
  activeId,
  tabsTrackRef,
  onSelectIndex,
  onPrev,
  onNext,
}: ServiceTabsNavigatorProps) {
  return (
    <div className="sticky top-[88px] z-20 mb-8 min-[901px]:top-[90px]">
      {/* Track Arrow Navigation Controls */}
      {items.length > 1 && (
        <div className="mb-3 flex items-center justify-between px-1 sm:px-2">
          <span className="rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-navy/75 shadow-xs backdrop-blur-sm">
            Featured Services ({items.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous service"
              className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy shadow-sm transition-all duration-200 hover:border-blue hover:bg-slate-50 hover:text-blue active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next service"
              className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy shadow-sm transition-all duration-200 hover:border-blue hover:bg-slate-50 hover:text-blue active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Horizontal Track of Service Tabs */}
      <div>
        <div
          ref={tabsTrackRef}
          role="tablist"
          aria-label="Featured services"
          className="flex max-w-full items-center gap-2.5 overflow-x-auto rounded-2xl border border-slate-200/90 bg-white/90 p-2.5 shadow-sm backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => {
            const isSelected = activeId === item.id;
            const IconComponent = item.icon;
            const theme = SERVICE_TAB_THEMES[index % SERVICE_TAB_THEMES.length];

            return (
              <button
                key={item.id}
                id={`opt4-tab-${item.id}`}
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectIndex(index)}
                className={`group relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${
                  isSelected
                    ? theme.activeTab
                    : `bg-slate-50/80 text-slate-700 ${theme.idleHover}`
                }`}
              >
                <div
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isSelected
                      ? theme.activeIcon
                      : `${theme.idleIcon} shadow-xs`
                  }`}
                >
                  <IconComponent size={18} />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] font-black tracking-wider uppercase ${theme.idleNumber}`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`block text-xs font-extrabold tracking-tight sm:text-sm ${
                        isSelected ? theme.accentText : ""
                      }`}
                    >
                      {item.tabLabel}
                    </span>
                  </div>
                  <span
                    className={`block max-w-[140px] truncate text-[10px] font-medium transition-colors ${
                      isSelected
                        ? "text-slate-600"
                        : "text-slate-400 group-hover:text-slate-500"
                    }`}
                  >
                    {item.tabSublabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
