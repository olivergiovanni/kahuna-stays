"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ISLAND_FILTERS, type IslandId, RESORTS } from "@/app/data/resorts";
import { SearchIcon } from "@/app/components/KahunaIcons";

export function BookingExperience() {
  const [selectedIsland, setSelectedIsland] = useState<IslandId>("all");
  const [formIsland, setFormIsland] = useState<IslandId>("all");
  const [dates, setDates] = useState("Dec 14 — Dec 18");
  const [guests, setGuests] = useState("2 Trainers, 2 Partners");
  const [searchStatus, setSearchStatus] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const visibleResorts =
    selectedIsland === "all"
      ? RESORTS
      : RESORTS.filter((resort) => resort.id === selectedIsland);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSelectedIsland(formIsland);
    const matched = ISLAND_FILTERS.find((item) => item.id === formIsland);
    setSearchStatus(
      `Showing available suites for ${matched ? matched.selectLabel : "All 4 Alola Islands"}.`,
    );
    document.getElementById("islands")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleReserve(resortName: string) {
    setToastMessage(
      `Suite hold started for ${resortName}. Rotom Concierge is preparing your itinerary.`,
    );
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  }

  return (
    <>
      {/* Centered Panorama Hero + Floating Search Dock */}
      <section className="relative">
        <div className="relative min-h-[380px] md:min-h-[540px] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/image_1.png"
            alt="Sunlit Alola coastline with turquoise lagoon, palms, and coastal resort pavilions"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-light-scrim/55 via-light-scrim/45 to-light-scrim/75 md:to-light-scrim/70" />

          <div className="relative z-10 max-w-4xl mx-auto px-gutter-md py-12 md:px-gutter-lg md:py-16 text-center flex flex-col items-center gap-gutter-md md:gap-gutter-lg">
            <span className="font-mono text-mono-sm uppercase tracking-wider px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface border border-light-outline-variant">
              <span className="md:hidden">4 Alola Islands</span>
              <span className="hidden md:inline">
                Melemele · Akala · Ula&apos;ula · Poni
              </span>
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Sunlit stays across all four Alola islands
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-light-inverse-on-surface text-pretty max-w-2xl">
              <span className="md:hidden">
                Boutique inns and overwater villas steps from Island Challenge
                trials, with Ride Pokémon transfers included.
              </span>
              <span className="hidden md:inline">
                Boutique coastal inns and overwater villas steps from Alola&apos;s
                Island Challenge trials, with Ride Pokémon transfers and Malasada
                morning tables.
              </span>
            </p>
          </div>
        </div>

        {/* Floating Search Dock (Mobile compact card / Desktop wide bar) */}
        <div
          id="booking-bar"
          className="relative z-20 max-w-5xl mx-auto px-gutter-md -mt-8 md:px-gutter-lg md:-mt-12 scroll-mt-20"
        >
          <form
            id="hero-search-form"
            role="search"
            onSubmit={handleSearchSubmit}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg md:rounded-xl p-4 shadow-md md:shadow-lg flex flex-col gap-3 md:grid md:grid-cols-12 md:gap-gutter-md md:items-center"
          >
            <div className="flex flex-col gap-1 pb-2 md:pb-0 md:px-3 md:col-span-4 border-b md:border-b-0 md:border-r border-light-outline-variant">
              <label
                htmlFor="search-island"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Island or resort
              </label>
              <select
                id="search-island"
                value={formIsland}
                onChange={(event) => setFormIsland(event.target.value as IslandId)}
                className="bg-transparent border-0 p-0 font-body text-body-lg text-light-on-surface focus:outline-none focus:ring-0"
              >
                {ISLAND_FILTERS.map((filter) => (
                  <option key={filter.id} value={filter.id}>
                    {filter.selectLabel}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 pb-2 border-b border-light-outline-variant md:col-span-6 md:gap-gutter-md md:pb-0 md:border-b-0">
              <div className="flex flex-col gap-1 md:px-3 md:border-r md:border-light-outline-variant min-w-0">
                <label
                  htmlFor="search-dates"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  <span className="md:hidden">Dates</span>
                  <span className="hidden md:inline">Check-in — Check-out</span>
                </label>
                <input
                  id="search-dates"
                  type="text"
                  value={dates}
                  onChange={(event) => setDates(event.target.value)}
                  className="w-full min-w-0 bg-transparent border-0 p-0 font-body text-body-md md:text-body-lg text-light-on-surface tabular-nums focus:outline-none focus:ring-0"
                />
              </div>

              <div className="flex flex-col gap-1 md:px-3 min-w-0">
                <label
                  htmlFor="search-guests"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  <span className="md:hidden">Party</span>
                  <span className="hidden md:inline">Trainers &amp; partners</span>
                </label>
                <select
                  id="search-guests"
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                  className="w-full min-w-0 bg-transparent border-0 p-0 font-body text-body-md md:text-body-lg text-light-on-surface tabular-nums focus:outline-none focus:ring-0"
                >
                  <option value="2 Trainers, 2 Partners">2 Trainers, 2 Partners</option>
                  <option value="1 Trainer, 1 Partner">1 Trainer, 1 Partner</option>
                  <option value="4 Trainers, 4 Partners">4 Trainers, 4 Partners</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 md:py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer"
              >
                <SearchIcon className="h-4 w-4 shrink-0" />
                <span className="md:hidden">Search island stays</span>
                <span className="hidden md:inline">Search</span>
              </button>
            </div>
          </form>

          {searchStatus ? (
            <p
              id="search-status"
              role="status"
              aria-live="polite"
              className="mt-3 text-center font-label text-label-sm text-light-secondary"
            >
              {searchStatus}
            </p>
          ) : null}
        </div>
      </section>

      {/* Four-Island Resort Collection + Pill Island Switcher */}
      <section
        id="islands"
        className="max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl scroll-mt-20 md:scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:flex-wrap md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              <span className="md:hidden">Four-island collection</span>
              <span className="hidden md:inline">The four-island collection</span>
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Choose your island sanctuary
            </h2>
          </div>

          {/* Horizontal Scrollable Pill Island Switcher on Mobile */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 flex-nowrap md:flex-wrap md:overflow-visible md:pb-0 -mx-gutter-md px-gutter-md md:mx-0 md:px-0"
            role="group"
            aria-label="Filter resorts by island"
          >
            {ISLAND_FILTERS.map((filter) => {
              const isActive = selectedIsland === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedIsland(filter.id)}
                  className={
                    isActive
                      ? "shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm md:text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer"
                      : "shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-sm md:text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low cursor-pointer"
                  }
                >
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stacked Mobile / 2-Col Desktop Resort Cards */}
        <div
          id="resort-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch"
        >
          {visibleResorts.map((resort) => (
            <article
              key={resort.id}
              data-island={resort.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full"
            >
              <div className="relative aspect-[16/10] bg-light-surface-container overflow-hidden">
                <Image
                  src={resort.image}
                  alt={resort.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 md:p-6 flex flex-col gap-3 md:gap-gutter-md flex-1 justify-between">
                <div className="flex flex-col gap-2 md:gap-gutter-sm">
                  <header className="flex items-start justify-between gap-2 md:gap-gutter-md">
                    <div>
                      <span className="font-mono text-mono-sm text-light-secondary uppercase">
                        <span className="md:hidden">{resort.islandShortLabel}</span>
                        <span className="hidden md:inline">{resort.islandLabel}</span>
                      </span>
                      <h3 className="font-headline text-title-md md:text-headline-md text-light-on-surface">
                        {resort.name}
                      </h3>
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums shrink-0">
                      <span className="md:hidden">{resort.priceShort}</span>
                      <span className="hidden md:inline">{resort.pricePerNight}</span>
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    <span className="md:hidden">{resort.shortDescription}</span>
                    <span className="hidden md:inline">{resort.description}</span>
                  </p>
                </div>
                <footer className="pt-3 md:pt-4 border-t border-light-outline-variant flex items-center justify-between gap-2 md:gap-gutter-md">
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {resort.capacity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleReserve(resort.name)}
                    className="inline-flex items-center justify-center px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm md:text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer"
                  >
                    <span>Reserve suite</span>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Reservation Confirmation Toast */}
      {toastMessage ? (
        <div
          id="booking-toast"
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 md:bottom-6 md:left-auto md:right-6 z-40 md:max-w-sm bg-light-inverse-surface text-light-inverse-on-surface rounded-md px-4 py-3 md:px-5 md:py-4 shadow-lg border border-light-outline"
        >
          <p className="font-body text-body-md">{toastMessage}</p>
        </div>
      ) : null}
    </>
  );
}
