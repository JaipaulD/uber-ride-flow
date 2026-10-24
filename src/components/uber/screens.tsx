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

export const FARE = { total: 45.12, share: 15.04 };
const money = (n: number) => `CA$${n.toFixed(2)}`;

/* ---------- 1. Plan your ride ---------- */
export function PlanRideScreen() {
  return (
    <div className="flex h-full flex-col px-4 pt-[58px]">
      <div className="flex items-center gap-3">
        <ArrowLeft className="h-6 w-6" />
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
          <div className="flex items-center justify-between px-1 py-3 text-[15px] font-medium">
            Totem Park Resi|
          </div>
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
          <li key={name} className={cn("flex items-center gap-3 py-3", i === 0 && "rounded-lg bg-muted -mx-2 px-2")}>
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
          </li>
        ))}
      </ul>
      <div className="mt-auto mb-8 flex items-center gap-3 rounded-lg bg-muted p-3 text-[13px]">
        <MapPin className="h-4 w-4" /> Set location on map
      </div>
    </div>
  );
}

/* ---------- shared ride list ---------- */
function RideRow({
  img,
  name,
  seats,
  eta,
  price,
  selected,
  tag,
}: {
  img: string;
  name: string;
  seats: number;
  eta: string;
  price: number;
  selected?: boolean;
  tag?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl px-2 py-2",
        selected ? "border-2 border-primary" : "border-2 border-transparent",
      )}
    >
      <img src={img} alt="" width={992} height={672} className="h-11 w-16 object-contain" loading="lazy" />
      <div className="flex-1 leading-tight">
        <div className="flex items-center gap-1 text-[15px] font-bold">
          {name}
          <span className="flex items-center text-[12px] font-medium">
            <User className="h-3 w-3" />
            {seats}
          </span>
        </div>
        <div className="text-[12px] text-muted-foreground">{eta}</div>
        {tag && <div className="text-[12px] font-semibold text-success">{tag}</div>}
      </div>
      <div className="text-[15px] font-bold">{money(price)}</div>
    </div>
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

/* ---------- 2. Choose a ride + Add co-payers entry ---------- */
export function ChooseRideScreen() {
  return (
    <>
      <MapView height={300} />
      <div className="absolute left-4 top-[56px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-screen shadow-md">
        <ArrowLeft className="h-5 w-5" />
      </div>
      <div className="sheet absolute inset-x-0 bottom-0 top-[268px] flex flex-col px-4 pt-2">
        <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-accent" />
        <h3 className="text-center text-[16px] font-bold">Choose a ride</h3>
        <div className="mt-2 space-y-0.5">
          <RideRow img={carX} name="UberX" seats={4} eta="12:09 · 5 min away" price={45.12} selected tag="Faster" />
          <RideRow img={carComfort} name="Comfort" seats={4} eta="12:11 · 7 min away" price={58.4} />
          <RideRow img={carXl} name="UberXL" seats={6} eta="12:13 · 9 min away" price={71.25} />
        </div>
        <div className="new-ui mt-3 flex items-center gap-3 bg-annotate-soft px-3 py-2.5">
          <NewTag />
          <Users className="h-5 w-5" />
          <div className="flex-1 leading-tight">
            <div className="text-[14px] font-bold">Splitting with friends?</div>
            <div className="text-[12px] text-muted-foreground">Add co-payers before you request</div>
          </div>
          <span className="text-[13px] font-bold underline">Add</span>
        </div>
        <div className="mt-1 border-t">
          <PaymentRow />
        </div>
        <button className="uber-btn mb-7 mt-auto">Choose UberX</button>
      </div>
    </>
  );
}

/* ---------- 3. Add co-payers sheet ---------- */
export function AddCoPayersScreen() {
  const contacts = [
    { n: "Maya Chen", i: "MC", t: 2 as const, sel: true, sub: "Split 4 rides with you" },
    { n: "Jordan Patel", i: "JP", t: 3 as const, sel: true, sub: "Split 1 ride with you" },
    { n: "Sam Lee", i: "SL", t: 1 as const, sel: false, sub: "+1 604-555-0142" },
    { n: "Priya Gill", i: "PG", t: 2 as const, sel: false, sub: "+1 778-555-0199" },
  ];
  return (
    <div className="flex h-full flex-col px-4 pt-[58px]">
      <div className="flex items-center">
        <X className="h-6 w-6" />
        <h2 className="flex-1 text-center text-[17px] font-bold">Split this ride</h2>
        <span className="w-6" />
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-muted px-3 py-2.5 text-[14px] text-muted-foreground">
        <Search className="h-4 w-4" /> Name or phone number
      </div>
      <div className="mt-4 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">Recent co-riders</div>
      <ul className="mt-1">
        {contacts.map((c) => (
          <li key={c.n} className="flex items-center gap-3 border-b py-3">
            <Avatar initials={c.i} tone={c.t} />
            <div className="flex-1 leading-tight">
              <div className="text-[15px] font-semibold">{c.n}</div>
              <div className="text-[12px] text-muted-foreground">{c.sub}</div>
            </div>
            <div
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-md border-2",
                c.sel ? "border-primary bg-primary text-primary-foreground" : "border-accent",
              )}
            >
              {c.sel && <Check className="h-4 w-4" strokeWidth={3} />}
            </div>
          </li>
        ))}
      </ul>

      <div className="new-ui mt-5 rounded-xl bg-muted p-3">
        <NewTag label="SPLIT PREVIEW" />
        <div className="flex items-center justify-between text-[14px]">
          <span className="font-semibold">UberX · split 3 ways</span>
          <span className="font-bold">{money(FARE.share)} each</span>
        </div>
        <div className="mt-2 flex h-2 overflow-hidden rounded-full">
          <div className="flex-1 bg-primary" />
          <div className="mx-0.5 flex-1 bg-avatar-2" />
          <div className="flex-1 bg-avatar-3" />
        </div>
        <p className="mt-2 text-[12px] leading-snug text-muted-foreground">
          Invites go out now. You can still request anytime — you won't have to wait for anyone.
        </p>
      </div>

      <button className="uber-btn mb-7 mt-auto">Send 2 invites</button>
    </div>
  );
}

/* ---------- 4. Co-payer (Maya) receives invite ---------- */
export function CoPayerInviteScreen() {
  return (
    <>
      <MapView height={300} compact />
      <div className="absolute inset-x-3 top-[54px] z-10 flex items-start gap-2.5 rounded-2xl bg-screen/95 p-3 shadow-lg backdrop-blur">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-[10px] font-black text-primary-foreground">
          Uber
        </div>
        <div className="flex-1 leading-tight">
          <div className="flex justify-between text-[12px] font-semibold">
            Uber <span className="font-normal text-muted-foreground">now</span>
          </div>
          <div className="text-[13px]">Amina wants to split an UberX home with you</div>
        </div>
      </div>
      <div className="sheet absolute inset-x-0 bottom-0 top-[270px] flex flex-col px-5 pt-3">
        <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-accent" />
        <div className="flex items-center gap-3">
          <Avatar initials="AK" tone={1} size={44} />
          <div className="leading-tight">
            <div className="text-[17px] font-bold">Amina invited you to split</div>
            <div className="text-[13px] text-muted-foreground">Not requested yet · 2 others invited</div>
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
          <div className="text-right text-[12px] text-muted-foreground">UberX</div>
        </div>
        <div className="new-ui mt-4 flex items-end justify-between px-1 py-1">
          <NewTag label="UP-FRONT SHARE" />
          <div>
            <div className="text-[12px] text-muted-foreground">Your share</div>
            <div className="text-[26px] font-bold leading-none">{money(FARE.share)}</div>
          </div>
          <div className="text-right text-[12px] text-muted-foreground">
            of {money(FARE.total)}
            <br />
            charged after the trip
          </div>
        </div>
        <div className="mt-3 border-t">
          <PaymentRow label="Visa •••• 1881" />
        </div>
        <div className="mb-7 mt-auto grid grid-cols-[1fr_2fr] gap-2">
          <button className="uber-btn uber-btn-secondary">Decline</button>
          <button className="uber-btn">Accept split</button>
        </div>
      </div>
    </>
  );
}

/* ---------- 5. Organizer sees status + max exposure before Request ---------- */
export function ReviewSplitScreen() {
  const max = FARE.share * 2;
  return (
    <>
      <MapView height={250} compact />
      <div className="absolute left-4 top-[56px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-screen shadow-md">
        <ArrowLeft className="h-5 w-5" />
      </div>
      <div className="sheet absolute inset-x-0 bottom-0 top-[220px] flex flex-col px-4 pt-2">
        <div className="mx-auto mb-1 h-1 w-9 rounded-full bg-accent" />
        <RideRow img={carX} name="UberX" seats={4} eta="12:09 · 5 min away" price={45.12} selected />

        <div className="new-ui mt-3 rounded-xl border p-3">
          <NewTag label="CO-PAYER STATUS" />
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-bold">Splitting 3 ways</span>
            <span className="text-[12px] font-semibold text-muted-foreground">1 of 2 accepted</span>
          </div>
          <ul className="mt-2 space-y-2">
            <li className="flex items-center gap-2.5">
              <Avatar initials="AK" tone={1} size={28} />
              <span className="flex-1 text-[13px] font-semibold">You</span>
              <span className="text-[13px] font-semibold">{money(FARE.share)}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Avatar initials="MC" tone={2} size={28} />
              <span className="flex-1 text-[13px] font-semibold">Maya</span>
              <span className="flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-bold text-success">
                <Check className="h-3 w-3" strokeWidth={3} /> Accepted
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Avatar initials="JP" tone={3} size={28} />
              <span className="flex-1 text-[13px] font-semibold">Jordan</span>
              <span className="flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-[11px] font-bold text-warning">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-warning" /> Waiting
              </span>
            </li>
          </ul>
        </div>

        <div className="new-ui mt-4 rounded-xl bg-warning-soft p-3">
          <NewTag label="MAX CHARGE" />
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] font-semibold">You could pay up to</span>
            <span className="text-[20px] font-bold">{money(max)}</span>
          </div>
          <p className="mt-1 flex gap-1.5 text-[11.5px] leading-snug text-muted-foreground">
            <Info className="mt-0.5 h-3 w-3 shrink-0" />
            If Jordan doesn't accept, you cover their {money(FARE.share)} share. Best case you pay{" "}
            {money(FARE.share)}.
          </p>
        </div>

        <div className="mt-1 border-t">
          <PaymentRow />
        </div>
        <button className="uber-btn mt-auto">Request UberX</button>
        <p className="mb-6 mt-1.5 text-center text-[11px] text-muted-foreground">
          Requesting won't wait — Jordan can still accept during the trip
        </p>
      </div>
    </>
  );
}

/* ---------- 6. Driver on the way, split confirmed ---------- */
export function OnTripScreen() {
  return (
    <>
      <MapView height={320} />
      <div className="sheet absolute inset-x-0 bottom-0 top-[290px] flex flex-col px-4 pt-2">
        <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-accent" />
        <div className="flex items-center justify-between border-b pb-3">
          <div className="text-[17px] font-bold">Meet at Gate 6</div>
          <div className="whitespace-nowrap rounded-md bg-primary px-2 py-1 text-[14px] font-bold text-primary-foreground">3 min</div>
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
          <img src={carX} alt="" width={992} height={672} className="h-12 w-20 object-contain" loading="lazy" />
        </div>
        <div className="flex gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-[13px] text-muted-foreground">
            <MessageSquare className="h-4 w-4" /> Send a message
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
            <PhoneIcon className="h-4 w-4" />
          </div>
        </div>

        <div className="new-ui mt-5 rounded-xl bg-success-soft p-3">
          <NewTag label="SPLIT CONFIRMED" />
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              <Avatar initials="AK" tone={1} size={26} className="ring-2 ring-success-soft" />
              <Avatar initials="MC" tone={2} size={26} className="ring-2 ring-success-soft" />
              <Avatar initials="JP" tone={3} size={26} className="ring-2 ring-success-soft" />
            </div>
            <div className="flex-1 leading-tight">
              <div className="text-[13px] font-bold">All 3 accepted</div>
              <div className="text-[11.5px] text-muted-foreground">Jordan just accepted</div>
            </div>
            <div className="text-right leading-tight">
              <div className="text-[11px] text-muted-foreground">You pay</div>
              <div className="text-[16px] font-bold">{money(FARE.share)}</div>
            </div>
          </div>
        </div>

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
