"use client";

import { Label } from "@/components/ui/label";

interface ComplianceCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}

export function ComplianceCheckbox({ checked, onChange, id = "compliance-agree" }: ComplianceCheckboxProps) {
  return (
    <div className="flex items-start gap-2">
      <input
        type="checkbox"
        id={id}
        className="mt-1 rounded"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <Label htmlFor={id} className="text-sm font-normal cursor-pointer leading-relaxed">
        I confirm this listing uses only the approved categories above and does not involve alcohol, narcotics/drugs,
        pork, firearms/weapons, prostitution/immoral services or suspicious massage parlors, or dating services.
      </Label>
    </div>
  );
}
