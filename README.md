# Uber Split Fare: concept prototype

An interactive prototype of a new Uber rider feature: invite friends to split a fare **before** you request, and see the most you could be charged.

**Live demo:** https://uber-ride-flow.lovable.app

> Concept prototype built for a UBC case competition. Not affiliated with or endorsed by Uber.

## The problem

Today, Uber's Split Fare only starts after the ride is requested. The organizer sends invites mid-trip and covers any share a friend doesn't accept, usually without knowing that until the receipt arrives.

## The solution

- **An optional "Splitting with friends?" row** on the ride-selection screen, placed right above payment. Ignoring it books exactly like today.
- **Invites go out before the ride is requested.** Each co-payer sees their exact share up front and accepts in one tap with a saved card.
- **Live status and a max charge.** The organizer sees who has accepted and the most they could pay if someone doesn't.
- **Request is never blocked.** Friends who haven't answered can still accept during the trip.

## Try it

The demo shows two phones side by side: Amina, the organizer, and Maya, a co-payer. Send invites from Amina's phone, accept on Maya's, and watch the status update. Below the demo are a today-vs-proposed flow comparison and every screen at a glance.

## Edge cases

| Situation | What happens |
|---|---|
| A friend declines | The organizer is told right away, covers that share, and the max charge updates before they request. |
| A friend hasn't answered yet | The request still goes through. The friend can accept during the trip; until then their share counts toward the organizer's max charge. |
| Nobody accepts | The ride books like a normal Uber ride, and the organizer sees the full fare as their max charge before requesting. |
| The organizer ignores the feature | Nothing changes. The split row is optional and the standard booking flow is untouched. |

The split math (who pays what, and the organizer's max charge) is covered by unit tests in `src/components/uber/data.test.ts`.

## Data model

![Entity relationship diagram of the Uber rider journey with the split-before-booking feature](docs/erd.png)

Entity relationship diagram (crow's foot notation) of the rider journey from request to rating, with the new feature added. Full-size vector version: [`docs/erd.svg`](docs/erd.svg).

- **New entities (teal):** `SPLIT_PROPOSAL` (the organizer's planned ride), `SPLIT_PARTICIPANT` (one row per rider, with their share and accept/decline status) and `PAYMENT_HOLD` (a hold on each co-payer's card for their share).
- **Changed entities (orange):** `RIDE_REQUEST` gains a nullable `proposal_id` and `FARE_SHARE` gains a nullable `hold_id`. Both are null for a standard booking, so the existing flow is unchanged.
- **How it flows:** organizer creates a proposal, friends accept and a hold is placed on their card, the proposal becomes a normal ride request, and after the trip the fare is split into one fare share per rider, each captured from its hold.
- **Metric hook:** today's "unpaid share moves to the organizer" shows up as `FARE_SHARE.status = reassigned`, so the success metric below can be counted straight from the data.

**Design change since the diagram:** the data model was first drawn for a stricter version where the ride waits until every friend has accepted (`becomes (all accepted)`). The prototype loosens this so waiting on friends never holds up the booking: the request is never blocked: anyone still pending can accept during the trip, and the organizer sees the worst case up front as the max charge.

## Success metric

**Organizer excess-payment rate:** the percentage of split-fare trips where the organizer ends up paying more than their agreed share.

## Built with

React, TypeScript, TanStack Start, Tailwind CSS and Vite. Prototyped with Lovable.

## Run locally

```bash
npm install
npm run dev
```
