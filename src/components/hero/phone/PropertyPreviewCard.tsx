import { heroPropertyPreviewCopy } from "../data/hero-conversation";
import { PropertyHeroImage } from "./PropertyHeroImage";

const THUMBNAILS = [
  { variant: "thumbA" as const, label: "Sala" },
  { variant: "thumbB" as const, label: "Cozinha" },
  { variant: "thumbC" as const, label: "Suíte" },
];

export function PropertyPreviewCard() {
  return (
    <div className="mt-[6px] overflow-hidden rounded-[8px] border border-[#dcefe4] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
      <div className="relative h-[68px] w-full overflow-hidden bg-[#e5e7eb]">
        <PropertyHeroImage variant="preview" />
      </div>
      <div className="flex gap-[4px] px-[6px] pb-[5px] pt-[4px]">
        {THUMBNAILS.map((thumb) => (
          <div
            key={thumb.variant}
            className="relative h-[24px] flex-1 overflow-hidden rounded-[4px] bg-[#e5e7eb] ring-1 ring-[#eef2ee]"
            title={thumb.label}
          >
            <PropertyHeroImage variant={thumb.variant} />
          </div>
        ))}
      </div>
      <div className="space-y-[4px] border-t border-[#eef2ee] px-[8px] py-[8px]">
        <p className="text-[8px] font-bold uppercase tracking-[0.05em] text-[#15803d]">
          {heroPropertyPreviewCopy.code}
        </p>
        <p className="text-[9px] font-bold leading-[1.18] text-[#111827]">
          {heroPropertyPreviewCopy.title}
        </p>
        <p className="text-[8px] font-medium leading-[1.28] text-[#6b7280]">
          {heroPropertyPreviewCopy.specs}
        </p>
        <p className="text-[8px] font-medium leading-none text-[#6b7280]">
          {heroPropertyPreviewCopy.builtArea}
        </p>
        <p className="text-[10px] font-bold leading-none text-[#111827]">
          {heroPropertyPreviewCopy.price}
        </p>
      </div>
    </div>
  );
}
