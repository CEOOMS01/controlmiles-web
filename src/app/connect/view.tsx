import { Fraunces } from "next/font/google";
import Image from "next/image";
import type { ReactNode } from "react";

// The website's own display face.
const display = Fraunces({ subsets: ["latin"], weight: ["600"] });

// The registered apps' own logos (public/connect/); an app without one shows only its name.
const APP_LOGOS: Record<string, string> = { ledgiproof: "/connect/ledgiproof.png" };

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="connect-page flex flex-1 flex-col bg-background text-foreground">
      <header className="border-b border-border bg-surface">
        <div className="flex h-16 items-center justify-end gap-2.5 px-6">
          <span className={`${display.className} text-xl font-semibold`}>
            Control<span className="text-accent">Miles</span>
          </span>
          <Image src="/logo_controlmiles.png" alt="" width={32} height={32} priority />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10 md:py-20">{children}</main>
    </div>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <h1 className={`${display.className} text-[1.75rem] leading-tight font-semibold text-balance md:text-4xl`}>
      {children}
    </h1>
  );
}

function Mark({ allowed }: { allowed: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`mt-0.5 shrink-0 ${allowed ? "text-success" : "text-muted"}`}
    >
      <path d={allowed ? "M5 12.5l4.5 4.5L19 7.5" : "M7 7l10 10M17 7L7 17"} />
    </svg>
  );
}

function Items({ title, items, allowed }: { title: string; items: string[]; allowed: boolean }) {
  return (
    <section>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2.5 text-[15px]">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Mark allowed={allowed} />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** What is asked on one side, what the driver does about it on the other (one under the other on a phone). */
export function RequestView({ clientId, appName, children }: { clientId: string; appName: string; children: ReactNode }) {
  const logo = APP_LOGOS[clientId];
  return (
    <Shell>
      <div className="grid gap-10 md:grid-cols-[1.15fr_1fr] md:gap-0">
        <div className="md:pr-16">
          {logo && (
            <Image src={logo} alt="" width={56} height={56} className="mb-6 rounded-xl bg-white ring-1 ring-border" priority />
          )}
          <Heading>{appName} wants to see your business trips</Heading>
          <div className="mt-8 grid grid-cols-2 gap-6">
            <Items title="It will see" items={["Date", "Miles", "Gig app", "Purpose"]} allowed />
            <Items title="It won't see" items={["Personal trips", "Your routes", "Your password"]} allowed={false} />
          </div>
        </div>
        <div className="border-t border-border pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-16">{children}</div>
      </div>
    </Shell>
  );
}
