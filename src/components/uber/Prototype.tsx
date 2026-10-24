import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Phone } from "./Phone";
import {
  AddCoPayersScreen,
  ChooseRideScreen,
  CoPayerInviteScreen,
  OnTripScreen,
  PlanRideScreen,
  ReviewSplitScreen,
} from "./screens";
import { CONTACTS, RIDES, type InviteStatus, type Invitee, type RideId } from "./data";
import { cn } from "@/lib/utils";

type Step = "plan" | "choose" | "copayers" | "review" | "trip";

const STEPS: { id: Step; label: string }[] = [
  { id: "choose", label: "Choose ride" },
  { id: "copayers", label: "Add co-payers" },
  { id: "review", label: "Review & request" },
  { id: "trip", label: "On the trip" },
];

export function Prototype() {
  const [step, setStep] = useState<Step>("choose");
  const [rideId, setRideId] = useState<RideId>("x");
  const [selected, setSelected] = useState<string[]>(["maya", "jordan"]);
  const [invites, setInvites] = useState<Record<string, InviteStatus>>({});
  const [justAccepted, setJustAccepted] = useState<string | null>(null);

  const ride = RIDES.find((r) => r.id === rideId) ?? RIDES[0]!;
  const invitees: Invitee[] = CONTACTS.flatMap((c) => {
    const status = invites[c.id];
    return status ? [{ contact: c, status }] : [];
  });
  const mayaStatus: InviteStatus | "none" = invites["maya"] ?? "none";

  const respond = (id: string, status: InviteStatus) => {
    setInvites((prev) => (prev[id] === "waiting" ? { ...prev, [id]: status } : prev));
    if (status === "accepted") setJustAccepted(CONTACTS.find((c) => c.id === id)?.first ?? null);
  };

  // Once the ride is requested, the other friends (not Maya — she's yours to tap) accept one by one.
  const pendingOthers = invitees
    .filter((i) => i.status === "waiting" && i.contact.id !== "maya")
    .map((i) => i.contact.id)
    .join(",");
  useEffect(() => {
    if (step !== "trip" || !pendingOthers) return;
    const ids = pendingOthers.split(",");
    const timers = ids.map((id, idx) => window.setTimeout(() => respond(id, "accepted"), 2500 + idx * 2000));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [step, pendingOthers]);

  const sendInvites = () => {
    setInvites((prev) => {
      const next: Record<string, InviteStatus> = {};
      selected.forEach((id) => (next[id] = prev[id] ?? "waiting"));
      return next;
    });
    setStep(selected.length > 0 ? "review" : "choose");
  };

  const restart = () => {
    setStep("choose");
    setRideId("x");
    setSelected(["maya", "jordan"]);
    setInvites({});
    setJustAccepted(null);
  };

  const hint = (() => {
    switch (step) {
      case "plan":
        return "Tap Totem Park Residence to go back to the map.";
      case "choose":
        return invitees.length === 0
          ? "Tap the blue “Splitting with friends?” row to invite co-payers."
          : `Tap “Choose ${ride.name}” to review the split.`;
      case "copayers":
        return "Tick who's splitting, then send the invites.";
      case "review":
        return mayaStatus === "waiting"
          ? "Maya just got the invite — tap Accept on her phone and watch this screen update."
          : `Tap “Request ${ride.name}”. Anyone still waiting can accept during the trip.`;
      case "trip":
        return invitees.some((i) => i.status === "waiting")
          ? "The rest of the group accepts while the driver is on the way."
          : "Done — tap Restart to run it again.";
    }
  })();

  const mayaHint =
    mayaStatus === "none"
      ? "Maya's phone lights up when Amina sends her an invite."
      : mayaStatus === "waiting"
        ? "Accept or decline as Maya."
        : mayaStatus === "accepted"
          ? "Maya's in. Her share is charged after the trip."
          : "Maya declined — Amina covers her share.";

  const activeIdx = STEPS.findIndex((s) => s.id === (step === "plan" ? "choose" : step));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {STEPS.map((s, i) => (
          <span
            key={s.id}
            className={cn(
              "flow-chip flex items-center gap-2",
              i === activeIdx && "border-primary bg-primary text-primary-foreground",
              i < activeIdx && "text-muted-foreground",
            )}
          >
            <span className="font-bold">{i + 1}</span> {s.label}
          </span>
        ))}
        <button
          type="button"
          onClick={restart}
          className="ml-auto flex items-center gap-1.5 rounded-full border bg-card px-4 py-2 text-[13px] font-semibold"
        >
          <RotateCcw className="h-4 w-4" /> Restart
        </button>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-x-16 gap-y-12">
        <div className="flex flex-col items-center">
          <PhoneLabel title="Amina's phone" sub="Organizer" />
          <Phone>
            <div key={step} className="absolute inset-0 animate-in fade-in duration-300">
              {step === "plan" && (
                <PlanRideScreen
                  destination="Totem Park Residence"
                  onBack={() => setStep("choose")}
                  onPick={() => setStep("choose")}
                />
              )}
              {step === "choose" && (
                <ChooseRideScreen
                  rideId={rideId}
                  invitees={invitees}
                  onSelectRide={setRideId}
                  onAddCoPayers={() => {
                    if (invitees.length > 0) setSelected(invitees.map((i) => i.contact.id));
                    setStep("copayers");
                  }}
                  onChoose={() => setStep("review")}
                  onBack={() => setStep("plan")}
                />
              )}
              {step === "copayers" && (
                <AddCoPayersScreen
                  selectedIds={selected}
                  total={ride.price}
                  rideName={ride.name}
                  onToggle={(id) =>
                    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
                  }
                  onClose={() => setStep("choose")}
                  onSend={sendInvites}
                />
              )}
              {step === "review" && (
                <ReviewSplitScreen
                  ride={ride}
                  invitees={invitees}
                  onBack={() => setStep("choose")}
                  onRequest={() => setStep("trip")}
                />
              )}
              {step === "trip" && <OnTripScreen ride={ride} invitees={invitees} justAccepted={justAccepted} />}
            </div>
          </Phone>
          <Hint>{hint}</Hint>
        </div>

        <div className="flex flex-col items-center">
          <PhoneLabel title="Maya's phone" sub="Co-payer" />
          <Phone>
            <div key={mayaStatus === "none" ? "idle" : "invite"} className="absolute inset-0 animate-in fade-in duration-300">
              <CoPayerInviteScreen
                status={mayaStatus}
                total={ride.price}
                rideName={ride.name}
                invitedCount={invitees.length}
                onAccept={() => respond("maya", "accepted")}
                onDecline={() => respond("maya", "declined")}
              />
            </div>
          </Phone>
          <Hint>{mayaHint}</Hint>
        </div>
      </div>
    </div>
  );
}

function PhoneLabel({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-5 w-[340px] leading-tight">
      <h3 className="text-[17px] font-bold">{title}</h3>
      <p className="text-xs font-medium text-muted-foreground">{sub}</p>
    </div>
  );
}

function Hint({ children }: { children: string }) {
  return (
    <p className="mt-6 flex w-[340px] gap-2 text-sm">
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-annotate pulse-dot" />
      <span>{children}</span>
    </p>
  );
}
