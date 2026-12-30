import Image from "next/image";
import { BookingExperience } from "@/app/components/BookingExperience";
import {
  ArrowForwardIcon,
  BakeryDiningIcon,
  SailingIcon,
  SmartToyIcon,
  SunIcon,
} from "@/app/components/KahunaIcons";
import { SiteHeader } from "@/app/components/SiteHeader";
import { GETAWAY_PASSES, RESORT_PERKS, type ResortPerk } from "@/app/data/resorts";

function PerkIcon({
  id,
  className,
}: {
  id: ResortPerk["id"];
  className?: string;
}) {
  switch (id) {
    case "concierge":
      return <SmartToyIcon className={className} />;
    case "breakfast":
      return <BakeryDiningIcon className={className} />;
    case "transfers":
      return <SailingIcon className={className} />;
  }
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main id="top" className="flex-1 flex flex-col gap-12 pb-12 md:gap-section md:pb-section">
        <BookingExperience />

        {/* Curated Island Getaways */}
        <section
          id="getaways"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-10 md:py-16 scroll-mt-16 md:scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md md:gap-gutter-xl">
            <div className="flex flex-col gap-1 md:gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                <span className="md:hidden">Curated getaways</span>
                <span className="hidden md:inline">Curated island getaways</span>
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                <span className="md:hidden">Island Challenge passes</span>
                <span className="hidden md:inline">
                  Multi-island passes built around the Island Challenge
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-gutter-lg items-stretch">
              {GETAWAY_PASSES.map((pass) => (
                <a
                  key={pass.title}
                  href="#booking-bar"
                  className={`${
                    pass.showOnMobile ? "flex" : "hidden md:flex"
                  } group bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 md:p-6 flex-col justify-between gap-2 md:gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container`}
                >
                  <div className="flex flex-col gap-2 md:gap-gutter-sm">
                    <header className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm text-light-primary">
                        {pass.badge}
                      </span>
                      <ArrowForwardIcon className="h-4 w-4 text-light-on-surface-variant transition-transform duration-state-change group-hover:translate-x-0.5 shrink-0" />
                    </header>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {pass.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {pass.description}
                    </p>
                  </div>
                  <span className="hidden md:inline font-label text-label-sm text-light-secondary">
                    {pass.perk}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Suites & Resort Perks */}
        <section
          id="perks"
          className="max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-lg grid grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center scroll-mt-20 md:scroll-mt-24"
        >
          <div className="col-span-12 lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <Image
                src="/images/image_6.png"
                alt="Sunlit Alola suite interior with teak beams, linen bedding, and ocean horizon"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-2 md:gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                <span className="md:hidden">Suites &amp; perks</span>
                <span className="hidden md:inline">Suites &amp; island perks</span>
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                <span className="md:hidden">Built for trainers and partners</span>
                <span className="hidden md:inline">
                  Designed for trainers and partner Pokémon alike
                </span>
              </h2>
              <p className="hidden md:block font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                Every suite pairs breathable rattan architecture with dedicated
                partner rest alcoves, Poké Bean espresso bars, and direct
                trial-site dispatch.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:gap-gutter-md">
              {RESORT_PERKS.map((perk) => (
                <article
                  key={perk.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 md:p-5 flex items-start gap-3 md:gap-gutter-md"
                >
                  <PerkIcon
                    id={perk.id}
                    className={`h-5 w-5 md:h-6 md:w-6 shrink-0 mt-0.5 ${perk.iconColorClass}`}
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {perk.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      <span className="md:hidden">{perk.shortDescription}</span>
                      <span className="hidden md:inline">{perk.description}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-gutter-lg">
          <div className="flex items-center gap-2 md:gap-gutter-sm flex-wrap">
            <SunIcon className="h-4 w-4 md:h-5 md:w-5 text-light-primary" />
            <span className="font-headline text-title-md text-light-on-surface">
              Kahuna Stays
            </span>
            <span className="hidden md:inline font-body text-body-md text-light-on-surface-variant ml-2">
              Melemele · Akala · Ula&apos;ula · Poni
            </span>
          </div>
          <p className="font-label text-label-sm text-light-on-surface-variant">
            <span className="md:hidden">
              Alola Hospitality Guild · Melemele · Akala · Ula&apos;ula · Poni
            </span>
            <span className="hidden md:inline">
              Alola Hospitality Guild · Rotom Concierge Desk open daily
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
