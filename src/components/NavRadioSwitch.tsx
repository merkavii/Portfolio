/*
 * From Uiverse.io by Xtenso - https://uiverse.io/Xtenso/bad-earwig-37
 * MIT License, Copyright (c) Xtenso (Stefan Borisov)
 */

"use client";

import React from "react";

export interface NavSwitchOption {
  id: string;
  label: string;
}

interface NavRadioSwitchProps {
  items: NavSwitchOption[];
  activeId: string;
  isRtl: boolean;
  onSelect: (id: string) => void;
}

export function NavRadioSwitch({
  items,
  activeId,
  isRtl,
  onSelect,
}: NavRadioSwitchProps) {
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const count = Math.max(1, items.length);
  const offsetPercent = isRtl ? -activeIndex * 100 : activeIndex * 100;

  return (
    <div
      id="siteNavFilter"
      role="radiogroup"
      aria-label="Primary Navigation"
      className="uiverse-nav-switch hidden md:flex"
      style={
        {
          "--uiverse-nav-count": count,
        } as React.CSSProperties
      }
    >
      {items.map((item) => {
        const inputId = `uiverse-nav-${item.id}`;
        const isChecked = activeId === item.id;
        return (
          <React.Fragment key={item.id}>
            <input
              id={inputId}
              name="site-nav-options"
              type="radio"
              className="uiverse-nav-input"
              checked={isChecked}
              onChange={() => onSelect(item.id)}
            />
            <label
              htmlFor={inputId}
              onClick={() => {
                if (isChecked) onSelect(item.id);
              }}
              className="uiverse-nav-option"
            >
              {item.label}
            </label>
          </React.Fragment>
        );
      })}
      <span
        aria-hidden="true"
        className="uiverse-nav-background"
        style={{
          width: `calc((100% - 8px) / ${count})`,
          transform: `translate3d(${offsetPercent}%, 0, 0)`,
        }}
      />
    </div>
  );
}
