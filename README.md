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

## Success metric

**Organizer excess-payment rate:** the percentage of split-fare trips where the organizer ends up paying more than their agreed share.

## Built with

React, TypeScript, TanStack Start, Tailwind CSS and Vite. Prototyped with Lovable.

## Run locally

```bash
npm install
npm run dev
```
