import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  Search,
  Star,
  User,
  Users,
  Check,
  Plus,
  MapPin,
  Info,
  Phone as PhoneIcon,
  MessageSquare,
  Shield,
  X,
} from "lucide-react";
import carX from "@/assets/car-x.png";
import carComfort from "@/assets/car-comfort.png";
import carXl from "@/assets/car-xl.png";
import { Avatar, MapView, NewTag } from "./Phone";
import { cn } from "@/lib/utils";
import {
  CONTACTS,
  RIDES,
  joinNames,
  money,
  splitFare,
  type InviteStatus,
  type Invitee,
  type Ride,
  type RideId,
} from "./data";

export const FARE = { total: 45.12, share: 15.04 };

const RIDE_IMG: Record<RideId, string> = { x: carX, comfort: carComfort, xl: carXl };
const UBER_X: Ride = RIDES[0]!;
const SAMPLE_REVIEW: Invitee[] = [
  { contact: CONTACTS[0]!, status: "accepted" },
  { contact: CONTACTS[1]!, status: "waiting" },
];
const SAMPLE_TRIP: Invitee[] = [
  { contact: CONTACTS[0]!, status: "accepted" },
  { contact: CONTACTS[1]!, status: "accepted" },
];

function BackButton({ onClick }: { onClick?: (() => void) | undefined }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back"
      className="absolute left-4 top-[56px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-screen shadow-md"
    >
      <ArrowLeft className="h-5 w-5" />
    </button>
  );
}

/* ---------- 1. Plan your ride ---------- */
export function PlanRideScreen({
  destination = "Totem Park Resi|",
  onBack,
  onPick,
}: {
  destination?: string;
  onBack?: () => void;
  onPick?: () => void;
}) {
  return (
    <div className="flex h-full flex-col px-4 pt-[58px]">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onBack} aria-label="Back">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h2 className="flex-1 text-center text-[17px] font-bold">Plan your ride</h2>
        <span className="w-6" />
      </div>
      <div className="mt-4 flex gap-2">
        <span className="uber-pill">
          <Clock className="h-4 w-4" /> Pickup now <ChevronDown className="h-4 w-4" />
        </span>
        <span className="uber-pill">
          <User className="h-4 w-4" /> For me <ChevronDown className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-4 flex items-stretch gap-3 rounded-xl border-2 border-primary p-1">
        <div className="flex flex-col items-center py-4 pl-3">
          <div className="h-2.5 w-2.5 rounded-full bg-primary" />
          <div className="my-1 w-px flex-1 bg-primary" />
          <div className="h-2.5 w-2.5 bg-primary" />
        </div>
        <div className="flex-1">
          <div className="border-b px-1 py-3 text-[15px]">Rogers Arena</div>
          <div className="flex items-center justify-between px-1 py-3 text-[15px] font-medium">{destination}</div>
        </div>
        <div className="flex items-center pr-2">
          <Plus className="h-5 w-5" />
        </div>
      </div>
      <ul className="mt-3">
        {[
          ["Totem Park Residence", "2525 West Mall, Vancouver", "6.1 km"],
          ["UBC Bus Loop", "University Blvd, Vancouver", "6.4 km"],
          ["Place Vanier Residence", "1935 Lower Mall, Vancouver", "6.8 km"],
          ["Kitsilano Beach", "1499 Arbutus St, Vancouver", "4.2 km"],
        ].map(([name, addr, dist], i) => (
          <li key={name}>
            <button
              type="button"
              onClick={onPick}
              className={cn("flex w-full items-center gap-3 py-3 text-left", i === 0 && "-mx-2 rounded-lg bg-muted px-2")}
              style={i === 0 ? { width: "calc(100% + 1rem)" } : undefined}
            >
              <div className="flex w-10 flex-col items-center gap-0.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-[10px] text-muted-foreground">{dist}</span>
              </div>
              <div className="flex-1 border-b pb-3">
                <div className="text-[15px] font-semibold">{name}</div>
                <div className="text-[13px] text-muted-foreground">{addr}</div>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <div className="mb-8 mt-auto flex items-center gap-3 rounded-lg bg-muted p-3 text-[13px]">
        <MapPin className="h-4 w-4" /> Set location on map
      </div>
    </div>
  );
}

/* ---------- shared ride list ---------- */
function RideRow({ ride, selected, onClick }: { ride: Ride; selected?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 rounded-xl border-2 px-2 py-2 text-left",
        selected ? "border-primary" : "border-transparent",
      )}
    >
      <img src={RIDE_IMG[ride.id]} alt="" width={992} height={672} className="h-11 w-16 object-contain" loading="lazy" />
      <div className="flex-1 leading-tight">
        <div className="flex items-center gap-1 text-[15px] font-bold">
          {ride.name}
          <span className="flex items-center text-[12px] font-medium">
            <User className="h-3 w-3" />
            {ride.seats}
          </span>
        </div>
        <div className="text-[12px] text-muted-foreground">{ride.eta}</div>
        {ride.tag && <div className="text-[12px] font-semibold text-success">{ride.tag}</div>}
      </div>
      <div className="text-[15px] font-bold">{money(ride.price)}</div>
    </button>
  );
}

function PaymentRow({ label = "Visa •••• 4242" }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 py-2.5 text-[14px] font-semibold">
      <div className="flex h-6 w-9 items-center justify-center rounded bg-primary text-[8px] font-black italic text-primary-foreground">
        VISA
      </div>
      {label}
      <ChevronRight className="ml-auto h-4 w-4" />
    </div>
  );
}

function StatusPill({ status }: { status: InviteStatus }) {
  if (status === "accepted")
    return (
      <span className="flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-bold text-success">
        <Check className="h-3 w-3" strokeWidth={3} /> Accepted
      </span>
    );
  if (status === "declined")
    return (
      <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-muted-foreground">Declined</span>
    );
  return (
    <span className="flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-[11px] font-bold text-warning">
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-warning" /> Waiting
    </span>
  );
}

/* ---------- 2. Choose a ride + Add co-payers entry ---------- */
export function ChooseRideScreen({
  rideId = "x",
  invitees = [],
  onSelectRide,
  onAddCoPayers,
  onChoose,
  onBack,
}: {
  rideId?: RideId;
  invitees?: Invitee[];
  onSelectRide?: (id: RideId) => void;
  onAddCoPayers?: () => void;
  onChoose?: () => void;
  onBack?: () => void;
}) {
  const ride = RIDES.find((r) => r.id === rideId) ?? UBER_X;
  const { share } = splitFare(ride.price, invitees.map((i) => i.status));
  return (
    <>
      <MapView height={300} />
      <BackButton onClick={onBack} />
      <div className="sheet absolute inset-x-0 bottom-0 top-[268px] flex flex-col px-4 pt-2">
        <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-accent" />
        <h3 className="text-center text-[16px] font-bold">Choose a ride</h3>
        <div className="mt-2 space-y-0.5">
          {RIDES.map((r) => (
            <RideRow key={r.id} ride={r} selected={r.id === rideId} onClick={() => onSelectRide?.(r.id)} />
          ))}
        </div>
        <button
          type="button"
          onClick={onAddCoPayers}
          className="new-ui mt-3 flex w-full items-center gap-3 bg-annotate-soft px-3 py-2.5 text-left"
        >
          <NewTag />
          {invitees.length === 0 ? (
            <>
              <Users className="h-5 w-5" />
              <div className="flex-1 leading-tight">
                <div className="text-[14px] font-bold">Splitting with friends?</div>
                <div className="text-[12px] text-muted-foreground">Add co-payers before you request</div>
              </div>
              <span className="text-[13px] font-bold underline">Add</span>
            </>
          ) : (
            <>
              <div className="flex -space-x-1.5">
                {invitees.map((i) => (
                  <Avatar
                    key={i.contact.id}
                    initials={i.contact.initials}
                    tone={i.contact.tone}
                    size={24}
                    className="text-[9px] ring-2 ring-annotate-soft"
                  />
                ))}
              </div>
              <div className="flex-1 leading-tight">
                <div className="text-[14px] font-bold">Splitting {invitees.length + 1} ways</div>
                <div className="text-[12px] text-muted-foreground">{money(share)} each · invites sent</div>
              </div>
              <span className="text-[13px] font-bold underline">Edit</span>
            </>
          )}
        </button>
        <div className="mt-1 border-t">
          <PaymentRow />
        </div>
        <button type="button" onClick={onChoose} className="uber-btn mb-7 mt-auto">
          Choose {ride.name}
        </button>
      </div>
    </>
  );
}

/* ---------- 3. Add co-payers sheet ---------- */
export function AddCoPayersScreen({
  selectedIds = ["maya", "jordan"],
  total = FARE.total,
  rideName = "UberX",
  onToggle,
  onClose,
  onSend,
}: {
  selectedIds?: string[];
  total?: number;
  rideName?: string;
  onToggle?: (id: string) => void;
  onClose?: () => void;
  onSend?: () => void;
}) {
  const selected = CONTACTS.filter((c) => selectedIds.includes(c.id));
  const { share, people } = splitFare(
    total,
    selected.map(() => "waiting"),
  );
  const segTone = { 1: "bg-avatar-1", 2: "bg-avatar-2", 3: "bg-avatar-3" } as const;
  return (
    <div className="flex h-full flex-col px-4 pt-[58px]">
      <div className="flex items-center">
        <button type="button" onClick={onClose} aria-label="Close">
          <X className="h-6 w-6" />
        </button>
        <h2 className="flex-1 text-center text-[17px] font-bold">Split this ride</h2>
        <span className="w-6" />
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-muted px-3 py-2.5 text-[14px] text-muted-foreground">
        <Search className="h-4 w-4" /> Name or phone number
      </div>
      <div className="mt-4 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">Recent co-riders</div>
      <ul className="mt-1">
        {CONTACTS.map((c) => {
          const sel = selectedIds.includes(c.id);
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onToggle?.(c.id)}
                className="flex w-full items-center gap-3 border-b py-3 text-left"
              >
                <Avatar initials={c.initials} tone={c.tone} />
                <div className="flex-1 leading-tight">
                  <div className="text-[15px] font-semibold">{c.name}</div>
                  <div className="text-[12px] text-muted-foreground">{c.sub}</div>
                </div>
                <div
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-md border-2",
                    sel ? "border-primary bg-primary text-primary-foreground" : "border-accent",
                  )}
                >
                  {sel && <Check className="h-4 w-4" strokeWidth={3} />}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="new-ui mt-5 rounded-xl bg-muted p-3">
        <NewTag label="SPLIT PREVIEW" />
        {selected.length === 0 ? (
          <div className="text-[14px] font-semibold text-muted-foreground">Pick friends to see each share</div>
        ) : (
          <>
            <div className="flex items-center justify-between text-[14px]">
              <span className="font-semibold">
                {rideName} · split {people} ways
              </span>
              <span className="font-bold">{money(share)} each</span>
            </div>
            <div className="mt-2 flex h-2 gap-0.5 overflow-hidden rounded-full">
              <div className="flex-1 bg-primary" />
              {selected.map((c) => (
                <div key={c.id} className={cn("flex-1", segTone[c.tone])} />
              ))}
            </div>
          </>
        )}
        <p className="mt-2 text-[12px] leading-snug text-muted-foreground">
          Invites go out now. You can still request anytime — you won't have to wait for anyone.
        </p>
      </div>

      <button type="button" onClick={onSend} className="uber-btn mb-7 mt-auto">
        {selected.length === 0 ? "Done" : `Send ${selected.length} invite${selected.length > 1 ? "s" : ""}`}
      </button>
    </div>
  );
}

/* ---------- Co-payer idle home (before any invite) ---------- */
function CoPayerIdleScreen({ name }: { name: string }) {
  return (
    <>
      <MapView height={470} compact showRoute={false} />
      <div className="sheet absolute inset-x-0 bottom-0 top-[440px] flex flex-col px-5 pt-5">
        <h3 className="text-[22px] font-bold leading-tight">Good evening, {name}</h3>
        <div className="mt-4 flex items-center gap-3 rounded-full bg-muted px-4 py-3 text-[16px] font-semibold">
          <Search className="h-5 w-5" /> Where to?
        </div>
        <p className="mt-6 text-center text-[12px] text-muted-foreground">No ride invites yet</p>
      </div>
    </>
  );
}

/* ---------- 4. Co-payer (Maya) receives invite ---------- */
export function CoPayerInviteScreen({
  status = "waiting",
  total = FARE.total,
  rideName = "UberX",
  invitedCount = 2,
  onAccept,
  onDecline,
}: {
  status?: InviteStatus | "none";
  total?: number;
  rideName?: string;
  invitedCount?: number;
  onAccept?: () => void;
  onDecline?: () => void;
}) {
  if (status === "none") return <CoPayerIdleScreen name="Maya" />;
  const share = splitFare(
    total,
    Array.from({ length: invitedCount }, () => "waiting" as const),
  ).share;
  return (
    <>
      <MapView height={300} compact />
      {status === "waiting" && (
        <div className="absolute inset-x-3 top-[54px] z-10 flex items-start gap-2.5 rounded-2xl bg-screen/95 p-3 shadow-lg backdrop-blur animate-in slide-in-from-top-4 fade-in duration-500">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-[10px] font-black text-primary-foreground">
            Uber
          </div>
          <div className="flex-1 leading-tight">
            <div className="flex justify-between text-[12px] font-semibold">
              Uber <span className="font-normal text-muted-foreground">now</span>
            </div>
            <div className="text-[13px]">Amina wants to split an {rideName} home with you</div>
          </div>
        </div>
      )}
      <div className="sheet absolute inset-x-0 bottom-0 top-[270px] flex flex-col px-5 pt-3">
        <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-accent" />
        <div className="flex items-center gap-3">
          <Avatar initials="AK" tone={1} size={44} />
          <div className="leading-tight">
            <div className="text-[17px] font-bold">Amina invited you to split</div>
            <div className="text-[13px] text-muted-foreground">
              {invitedCount > 1 ? `${invitedCount} people invited` : "Just you invited"}
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-3 rounded-xl bg-muted p-3">
          <div className="flex flex-col items-center py-1">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <div className="my-0.5 w-px flex-1 bg-primary" />
            <div className="h-2 w-2 bg-primary" />
          </div>
          <div className="flex-1 space-y-2 text-[13px]">
            <div className="font-semibold">Rogers Arena</div>
            <div className="font-semibold">Totem Park Residence</div>
          </div>
          <div className="text-right text-[12px] text-muted-foreground">{rideName}</div>
        </div>
        <div className="new-ui mt-4 flex items-end justify-between px-1 py-1">
          <NewTag label="UP-FRONT SHARE" />
          <div>
            <div className="text-[12px] text-muted-foreground">Your share</div>
            <div className="text-[26px] font-bold leading-none">{money(share)}</div>
          </div>
          <div className="text-right text-[12px] text-muted-foreground">
            of {money(total)}
            <br />
            charged after the trip
          </div>
        </div>
        <div className="mt-3 border-t">
          <PaymentRow label="Visa •••• 1881" />
        </div>
        {status === "waiting" && (
          <div className="mb-7 mt-auto grid grid-cols-[1fr_2fr] gap-2">
            <button type="button" onClick={onDecline} className="uber-btn uber-btn-secondary">
              Decline
            </button>
            <button type="button" onClick={onAccept} className="uber-btn">
              Accept split
            </button>
          </div>
        )}
        {status === "accepted" && (
          <div className="mb-7 mt-auto flex items-center gap-3 rounded-xl bg-success-soft p-3 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success text-primary-foreground">
              <Check className="h-5 w-5" strokeWidth={3} />
            </div>
            <div className="leading-tight">
              <div className="text-[14px] font-bold">You're in</div>
              <div className="text-[12px] text-muted-foreground">Amina can see you accepted</div>
            </div>
          </div>
        )}
        {status === "declined" && (
          <div className="mb-7 mt-auto rounded-xl bg-muted p-3 text-center text-[13px] font-semibold text-muted-foreground">
            You declined · Amina has been told
          </div>
        )}
      </div>
    </>
  );
}

/* ---------- 5. Organizer sees status + max exposure before Request ---------- */
export function ReviewSplitScreen({
  ride = UBER_X,
  invitees = SAMPLE_REVIEW,
  onBack,
  onRequest,
}: {
  ride?: Ride;
  invitees?: Invitee[];
  onBack?: () => void;
  onRequest?: () => void;
}) {
  const s = splitFare(ride.price, invitees.map((i) => i.status));
  const notAccepted = invitees.filter((i) => i.status !== "accepted");
  const waitingNames = invitees.filter((i) => i.status === "waiting").map((i) => i.contact.first);
  const declinedNames = invitees.filter((i) => i.status === "declined").map((i) => i.contact.first);
  // Give the sheet more room as more friends are added, so the max charge stays in view.
  const sheetTop = 220 - Math.max(0, invitees.length - 2) * 55;
  return (
    <>
      <MapView height={sheetTop + 30} compact />
      <BackButton onClick={onBack} />
      <div className="sheet absolute inset-x-0 bottom-0 flex flex-col px-4 pt-2" style={{ top: sheetTop }}>
        <div className="mx-auto mb-1 h-1 w-9 rounded-full bg-accent" />
        <RideRow ride={ride} selected />

        {invitees.length > 0 && (
          <div className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1 pb-2 pt-3">
            <div className="new-ui rounded-xl border p-3">
              <NewTag label="CO-PAYER STATUS" />
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-bold">Splitting {s.people} ways</span>
                <span className="text-[12px] font-semibold text-muted-foreground">
                  {s.accepted} of {invitees.length} accepted
                </span>
              </div>
              <ul className="mt-2 space-y-2">
                <li className="flex items-center gap-2.5">
                  <Avatar initials="AK" tone={1} size={28} />
                  <span className="flex-1 text-[13px] font-semibold">You</span>
                  <span className="text-[13px] font-semibold">{money(s.share)}</span>
                </li>
                {invitees.map((i) => (
                  <li key={i.contact.id} className="flex items-center gap-2.5">
                    <Avatar initials={i.contact.initials} tone={i.contact.tone} size={28} />
                    <span className="flex-1 text-[13px] font-semibold">{i.contact.first}</span>
                    <StatusPill status={i.status} />
                  </li>
                ))}
              </ul>
            </div>

            {notAccepted.length === 0 ? (
              <div className="new-ui mt-4 rounded-xl bg-success-soft p-3">
                <NewTag label="MAX CHARGE" />
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] font-semibold">Everyone's in · you pay</span>
                  <span className="text-[20px] font-bold">{money(s.maxCharge)}</span>
                </div>
              </div>
            ) : (
              <div className="new-ui mt-4 rounded-xl bg-warning-soft p-3">
                <NewTag label="MAX CHARGE" />
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] font-semibold">You could pay up to</span>
                  <span className="text-[20px] font-bold">{money(s.maxCharge)}</span>
                </div>
                <p className="mt-1 flex gap-1.5 text-[11.5px] leading-snug text-muted-foreground">
                  <Info className="mt-0.5 h-3 w-3 shrink-0" />
                  <span>
                    {declinedNames.length > 0 && `${joinNames(declinedNames)} declined. `}
                    {waitingNames.length > 0 &&
                      `If ${joinNames(waitingNames)} ${waitingNames.length > 1 ? "don't" : "doesn't"} accept, you cover ${waitingNames.length > 1 ? "their shares" : "their " + money(s.share) + " share"}. `}
                    Best case you pay {money(s.bestCase)}.
                  </span>
                </p>
              </div>
            )}
          </div>
        )}

        <div className={cn("border-t", invitees.length === 0 && "mt-3")}>
          <PaymentRow />
        </div>
        <button type="button" onClick={onRequest} className={cn("uber-btn", invitees.length === 0 && "mt-auto")}>
          Request {ride.name}
        </button>
        <p className="mb-6 mt-1.5 text-center text-[11px] text-muted-foreground">
          {invitees.length === 0
            ? "You'll pay the full fare"
            : waitingNames.length > 0
              ? `Requesting won't wait — ${joinNames(waitingNames)} can still accept during the trip`
              : "Split is locked in"}
        </p>
      </div>
    </>
  );
}

/* ---------- 6. Driver on the way, split confirmed ---------- */
export function OnTripScreen({
  ride = UBER_X,
  invitees = SAMPLE_TRIP,
  justAccepted = "Jordan",
}: {
  ride?: Ride;
  invitees?: Invitee[];
  justAccepted?: string | null;
}) {
  const s = splitFare(ride.price, invitees.map((i) => i.status));
  const allIn = invitees.length > 0 && s.accepted === invitees.length;
  const waitingNames = invitees.filter((i) => i.status === "waiting").map((i) => i.contact.first);
  return (
    <>
      <MapView height={320} />
      <div className="sheet absolute inset-x-0 bottom-0 top-[290px] flex flex-col px-4 pt-2">
        <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-accent" />
        <div className="flex items-center justify-between border-b pb-3">
          <div className="text-[17px] font-bold">Meet at Gate 6</div>
          <div className="whitespace-nowrap rounded-md bg-primary px-2 py-1 text-[14px] font-bold text-primary-foreground">
            3 min
          </div>
        </div>
        <div className="flex items-center gap-3 py-3">
          <div className="relative">
            <Avatar initials="DK" tone={2} size={48} />
            <span className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-screen px-1.5 text-[10px] font-bold shadow">
              4.94 <Star className="h-2.5 w-2.5 fill-current" />
            </span>
          </div>
          <div className="flex-1 leading-tight">
            <div className="text-[13px] text-muted-foreground">Daljit</div>
            <div className="text-[18px] font-bold tracking-wide">CK8 42P</div>
            <div className="text-[13px] text-muted-foreground">White Toyota Corolla</div>
          </div>
          <img src={RIDE_IMG[ride.id]} alt="" width={992} height={672} className="h-12 w-20 object-contain" loading="lazy" />
        </div>
        <div className="flex gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-[13px] text-muted-foreground">
            <MessageSquare className="h-4 w-4" /> Send a message
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
            <PhoneIcon className="h-4 w-4" />
          </div>
        </div>

        {invitees.length > 0 && (
          <div
            key={allIn ? "all" : `some-${s.accepted}`}
            className={cn(
              "new-ui mt-5 rounded-xl p-3 animate-in fade-in duration-500",
              allIn ? "bg-success-soft" : "bg-warning-soft",
            )}
          >
            <NewTag label={allIn ? "SPLIT CONFIRMED" : "SPLIT IN PROGRESS"} />
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                <Avatar initials="AK" tone={1} size={26} className="text-[9px] ring-2 ring-screen" />
                {invitees.map((i) => (
                  <Avatar
                    key={i.contact.id}
                    initials={i.contact.initials}
                    tone={i.contact.tone}
                    size={26}
                    className={cn("text-[9px] ring-2 ring-screen", i.status !== "accepted" && "opacity-40")}
                  />
                ))}
              </div>
              <div className="flex-1 leading-tight">
                <div className="text-[13px] font-bold">
                  {allIn ? `All ${s.people} accepted` : `${s.accepted} of ${invitees.length} accepted`}
                </div>
                <div className="text-[11.5px] text-muted-foreground">
                  {allIn
                    ? justAccepted
                      ? `${justAccepted} just accepted`
                      : "Split locked in"
                    : waitingNames.length > 0
                      ? `Waiting on ${joinNames(waitingNames)}`
                      : "Some friends declined"}
                </div>
              </div>
              <div className="text-right leading-tight">
                <div className="text-[11px] text-muted-foreground">{allIn ? "You pay" : "Up to"}</div>
                <div className="text-[16px] font-bold">{money(s.maxCharge)}</div>
              </div>
            </div>
          </div>
        )}

        <div className="mb-8 mt-auto flex items-center gap-2 text-[13px] font-semibold">
          <Shield className="h-4 w-4" /> Safety
          <span className="ml-auto flex items-center gap-1 text-muted-foreground">
            <CreditCard className="h-4 w-4" /> Visa •••• 4242
          </span>
        </div>
      </div>
    </>
  );
}
