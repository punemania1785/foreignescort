import { WhatsAppLink } from "@/components/WhatsAppLink";
import type { CityAreaSidebarBlock } from "@/constants/cityAreaPages/types";
import { FOOTER } from "@/constants/homepage";

type CityAreaInfoSidebarProps = {
  blocks: CityAreaSidebarBlock[];
  whatsappAreaLabel: string;
};

function resolveContactValue(label: string, value: string) {
  if (label === "Phone") {
    return (
      <a href={FOOTER.contact.phoneLink} className="text-white/90 hover:text-[#d8c58b] transition-colors">
        {FOOTER.contact.phone}
      </a>
    );
  }
  if (label === "WhatsApp") {
    return (
      <a
        href={FOOTER.contact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="text-emerald-400/90 hover:text-emerald-300 transition-colors"
      >
        {value}
      </a>
    );
  }
  if (label === "Email" || label === "Telegram") {
    return (
      <a
        href={FOOTER.contact.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/90 hover:text-[#d8c58b] transition-colors"
      >
        Message the desk
      </a>
    );
  }
  return <span className="text-white font-medium">{value}</span>;
}

export function CityAreaInfoSidebar({ blocks, whatsappAreaLabel }: CityAreaInfoSidebarProps) {
  return (
    <aside className="city-area-sidebar space-y-4" aria-label="Area booking information">
      {blocks.map((block) => {
        const Icon = block.icon;
        return (
          <div
            key={block.title}
            className="rounded-xl border border-white/10 bg-[#121212] p-5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.8)]"
          >
            <div className="mb-4 flex items-center gap-2.5 border-b border-white/10 pb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#d8c58b]">
                <Icon size={16} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="font-display text-lg text-[#d8c58b]">{block.title}</h3>
            </div>

            {block.type === "rows" ? (
              <ul className="space-y-0">
                {block.rows.map((row, index) => (
                  <li
                    key={row.label}
                    className={`flex items-center justify-between gap-3 py-2.5 text-sm ${
                      index < block.rows.length - 1 ? "border-b border-white/[0.06]" : ""
                    }`}
                  >
                    <span className="text-white/50">{row.label}</span>
                    <span className="text-right text-sm">{resolveContactValue(row.label, row.value)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-0">
                {block.items.map((item, index) => (
                  <li
                    key={item}
                    className={`py-2.5 text-sm text-white/80 ${
                      index < block.items.length - 1 ? "border-b border-white/[0.06]" : ""
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}

      <WhatsAppLink
        message={`Hi, I would like to book a companion in ${whatsappAreaLabel}`}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d8c58b] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-white"
      >
        WhatsApp {whatsappAreaLabel}
      </WhatsAppLink>
    </aside>
  );
}
