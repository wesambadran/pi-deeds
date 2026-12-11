"use client";

import { useMemo } from "react";
import { Label } from "@/components/ui/label";
import type { CascadingCategory } from "@/lib/data";

interface CascadingCategorySelectProps {
  categories: CascadingCategory[];
  category: string;
  subcategory: string;
  onCategoryChange: (value: string) => void;
  onSubcategoryChange: (value: string) => void;
}

/**
 * Enforces the platform's predefined cascading category taxonomy.
 * There is intentionally no free-text field here — the listing
 * title is derived entirely from the chosen category/subcategory.
 */
export function CascadingCategorySelect({
  categories,
  category,
  subcategory,
  onCategoryChange,
  onSubcategoryChange,
}: CascadingCategorySelectProps) {
  const subcategories = useMemo(
    () => categories.find((c) => c.value === category)?.subcategories ?? [],
    [categories, category]
  );

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Category</Label>
        <select
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={category}
          onChange={(e) => {
            onCategoryChange(e.target.value);
            onSubcategoryChange("");
          }}
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.value} value={c.value}>
              {c.icon} {c.label}
            </option>
          ))}
        </select>
      </div>

      {category && (
        <div className="space-y-2">
          <Label>Specific type</Label>
          <select
            className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={subcategory}
            onChange={(e) => onSubcategoryChange(e.target.value)}
          >
            <option value="">Select specific type</option>
            {subcategories.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">
            Your listing title is generated automatically from this selection — free-text titles are not permitted.
          </p>
        </div>
      )}
    </div>
  );
}
