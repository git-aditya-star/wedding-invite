import { Phone, RotateCcw } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

interface FamilyFooterProps {
  onReplayDoors: () => void;
}

export function FamilyFooter({ onReplayDoors }: FamilyFooterProps) {
  const { blessings, contacts, couple, invocation } = weddingConfig;

  return (
    <footer
      id="blessings"
      data-snap-page
      className="snap-page relative z-10 flex min-h-[100dvh] flex-col justify-center border-t border-[#B88B3A]/30 bg-[#FAF5EA] px-6 pt-16 pb-24 text-[#2E1D20] sm:pt-20 sm:pb-28"
    >
      <div className="mx-auto max-w-[540px] text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#6A1B29] uppercase">
          {blessings.heading}
        </p>

        <div className="mt-4 space-y-1.5 text-sm text-[#473337] sm:text-base">
          {blessings.elders.map((elder) => (
            <p key={elder}>{elder}</p>
          ))}
        </div>

        <p className="mt-5 text-sm italic text-[#5C474B]">{blessings.closingNote}</p>

        <div aria-hidden="true" className="mx-auto my-10 h-px w-24 bg-[#B88B3A]/45" />

        <h2 className="text-base font-medium tracking-[0.2em] text-[#6A1B29] uppercase sm:text-lg">
          Family Contacts
        </h2>
        <p className="mt-1 text-sm text-[#5C474B]">
          For any assistance with timings or venue directions
        </p>

        <div className="mx-auto mt-8 grid max-w-[440px] grid-cols-1 gap-4 sm:grid-cols-2">
          {contacts.map((contact) => (
            <div
              key={contact.phoneRaw}
              className="rounded-xl border border-[#B88B3A]/40 bg-[#F4EAD8]/60 p-4 text-center"
            >
              <p className="text-sm font-semibold text-[#2E1D20]">{contact.name}</p>
              <p className="mt-0.5 text-xs text-[#5C474B]">{contact.relation}</p>
              <a
                href={`tel:${contact.phoneRaw}`}
                className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#6A1B29]/30 bg-[#FAF5EA] px-3 py-2 text-xs font-medium tabular-nums text-[#6A1B29] transition-colors hover:bg-[#6A1B29] hover:text-[#FAF5EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B29]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{contact.phoneDisplay}</span>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-[#B88B3A]/25 pt-10">
          <button
            type="button"
            onClick={onReplayDoors}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#B88B3A]/55 bg-[#F4EAD8]/80 px-5 py-2.5 text-xs font-medium text-[#2E1D20] transition-colors hover:bg-[#F4EAD8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B29]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#6A1B29]" aria-hidden="true" />
            <span>Replay Palace Door Entrance</span>
          </button>

          <p className="text-[11px] font-medium tracking-[0.2em] text-[#6A1B29] uppercase">
            {invocation.mantraTitle}
          </p>
          <p className="font-script text-3xl text-[#6A1B29]">
            {couple.displayHeading}
          </p>
          <p className="text-xs text-[#5C474B]">{couple.dateSummary}</p>
        </div>
      </div>
    </footer>
  );
}
