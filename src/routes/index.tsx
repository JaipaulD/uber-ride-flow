import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Phone } from "@/components/uber/Phone";
import { Prototype } from "@/components/uber/Prototype";
import {
  AddCoPayersScreen,
  ChooseRideScreen,
  CoPayerInviteScreen,
  OnTripScreen,
  PlanRideScreen,
  ReviewSplitScreen,
} from "@/components/uber/screens";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Uber Split Fare — Add co-payers before you request" },
      {
        name: "description",
        content:
          "Uber-style screen sketches and flow for showing co-payer confirmations and the organizer's maximum charge before Request.",
      },
      { property: "og:title", content: "Uber Split Fare — Add co-payers before you request" },
      {
        property: "og:description",
        content: "Screen sketches and user flow for a pre-request Split Fare on the Uber rider app.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Step = {
  title: string;
  who: string;
  screen: ReactNode;
  notes: string[];
};

const steps: Step[] = [
  {
    title: "Enter destination",
    who: "Amina · organizer",
    screen: <PlanRideScreen />,
    notes: ["Unchanged Uber flow. Rogers Arena → Totem Park at midnight."],
  },
  {
    title: "Choose a ride",
    who: "Amina · organizer",
    screen: <ChooseRideScreen />,
    notes: [
      "New optional row: “Splitting with friends? Add co-payers.”",
      "Sits above payment so it's seen at the decision point — ignoring it books exactly like today.",
    ],
  },
  {
    title: "Pick co-payers",
    who: "Amina · organizer",
    screen: <AddCoPayersScreen />,
    notes: [
      "Recent co-riders surface first for speed.",
      "Live preview of each person's share. Invites are sent immediately.",
    ],
  },
  {
    title: "Friend accepts",
    who: "Maya · co-payer",
    screen: <CoPayerInviteScreen />,
    notes: [
      "Invite arrives before the ride is requested, with her exact share up front.",
      "One tap to accept with her saved card.",
    ],
  },
  {
    title: "See status + max charge",
    who: "Amina · organizer",
    screen: <ReviewSplitScreen />,
    notes: [
      "Live accepted / waiting status per friend.",
      "Worst-case charge shown before Request — the root-cause fix.",
      "Request is never blocked; waiting friends can still accept.",
    ],
  },
  {
    title: "Trip — split locked in",
    who: "Amina · organizer",
    screen: <OnTripScreen />,
    notes: [
      "Status keeps updating after Request.",
      "Once all accept, Amina only pays her agreed share.",
    ],
  },
];

const currentFlow = [
  { l: "Enter destination" },
  { l: "Choose ride" },
  { l: "Request", pain: true },
  { l: "Open Split Fare → invite" },
  { l: "Pay any unaccepted shares", pain: true },
];

const newFlow = [
  { l: "Enter destination" },
  { l: "Choose ride" },
  { l: "Add co-payers (optional)", isNew: true },
  { l: "Friends accept", isNew: true },
  { l: "See max charge", isNew: true },
  { l: "Request — never blocked" },
];

function FlowRow({
  label,
  items,
}: {
  label: string;
  items: { l: string; pain?: boolean; isNew?: boolean }[];
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <div className="w-24 shrink-0 text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <div key={it.l} className="flex items-center gap-2">
            <span className={`flow-chip ${it.pain ? "flow-chip-pain" : ""} ${it.isNew ? "flow-chip-new" : ""}`}>
              {it.l}
            </span>
            {i < items.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <main className="min-h-screen pb-24">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <span className="text-2xl font-bold tracking-tight">Uber</span>
          <p className="mt-2 text-xs font-medium opacity-70">
            Concept prototype for a UBC case competition, not affiliated with Uber
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pt-12">
        <p className="text-sm font-semibold text-muted-foreground">Rider app · Split Fare · Concept sketches</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          Know who's paying before you tap Request.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Amina, 22, is splitting a {"\u0024"}45 UberX home from Rogers Arena with two friends. Today she only finds out
          who pays after the car is booked. These screens move the invite — and her worst-case charge — before Request.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-10">
        <div className="rounded-2xl bg-card p-6 md:p-8">
          <h2 className="text-2xl font-bold tracking-tight">Try it</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap through Amina's phone. When she sends invites, accept on Maya's phone and watch the status update.
          </p>
          <div className="mt-6">
            <Prototype />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-16">
        <h2 className="text-2xl font-bold tracking-tight">Today vs. proposed</h2>
        <div className="mt-6 space-y-4 rounded-2xl bg-card p-6">
          <FlowRow label="Today" items={currentFlow} />
          <div className="border-t" />
          <FlowRow label="Proposed" items={newFlow} />
          <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="flow-chip flow-chip-pain px-2 py-0.5">&nbsp;</span> Pain point
            </span>
            <span className="flex items-center gap-2">
              <span className="flow-chip flow-chip-new px-2 py-0.5">&nbsp;</span> New in this concept
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Every screen at a glance</h2>
          <span className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
            <span className="inline-block h-3 w-5 rounded-sm outline-2 outline-dashed outline-annotate" /> Dashed blue =
            new UI
          </span>
        </div>

        <div className="mt-8 grid gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((s, i) => (
            <article key={s.title} className="flex flex-col items-center">
              <div className="mb-5 flex w-[340px] items-center gap-3">
                <span className="step-badge">{i + 1}</span>
                <div className="leading-tight">
                  <h3 className="text-[17px] font-bold">{s.title}</h3>
                  <p className="text-xs font-medium text-muted-foreground">{s.who}</p>
                </div>
              </div>
              <Phone>{s.screen}</Phone>
              <ul className="mt-6 w-[340px] space-y-2 text-sm">
                {s.notes.map((n) => (
                  <li key={n} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-20">
        <div className="grid gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:grid-cols-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">What we'd measure</p>
            <p className="mt-2 text-xl font-bold">Organizer excess-payment rate</p>
          </div>
          <p className="text-sm opacity-80 md:col-span-2">
            % of shared-fare trips where the organizer ends up paying more than their agreed share — compared between
            riders who see this flow and those who don't. We'd also watch time-to-request so the extra row doesn't slow
            booking down.
          </p>
        </div>
      </section>
    </main>
  );
}
