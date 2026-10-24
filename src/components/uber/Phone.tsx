import type { ReactNode } from "react";
import { Signal, Wifi, BatteryFull } from "lucide-react";
import mapImg from "@/assets/map.jpg";
import { cn } from "@/lib/utils";

export function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <StatusBar />
        <div className="absolute left-1/2 top-[10px] z-30 h-[30px] w-[100px] -translate-x-1/2 rounded-full bg-bezel" />
        {children}
        <div className="absolute bottom-2 left-1/2 z-30 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-[50px] items-center justify-between px-8 pt-1 text-[14px] font-semibold">
      <span>12:04</span>
      <span className="flex items-center gap-1">
        <Signal className="h-3.5 w-3.5" strokeWidth={3} />
        <Wifi className="h-3.5 w-3.5" strokeWidth={3} />
        <BatteryFull className="h-4 w-4" strokeWidth={2.5} />
      </span>
    </div>
  );
}

/** Map with a route from Rogers Arena (pickup) to Totem Park (dropoff). */
export function MapView({
  height,
  compact,
  showRoute = true,
}: {
  height: number;
  compact?: boolean;
  showRoute?: boolean;
}) {
  return (
    <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height }}>
      <img
        src={mapImg}
        alt=""
        width={768}
        height={1408}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: compact ? "50% 55%" : "50% 45%" }}
      />
      {showRoute && (
        <>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 400" preserveAspectRatio="none">
            <path
              d="M240 300 L240 250 L200 250 L200 190 L130 190 L130 130 L80 130 L80 90"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinejoin="round"
              className="text-primary"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* pickup */}
          <div className="absolute" style={{ left: "75%", top: "75%" }}>
            <div className="-translate-x-1/2 -translate-y-1/2">
              <div className="h-3.5 w-3.5 rounded-full border-[3.5px] border-primary bg-screen" />
            </div>
            <div className="map-pin-label absolute -left-24 top-1">Rogers Arena</div>
          </div>
          {/* dropoff */}
          <div className="absolute" style={{ left: "25%", top: "22.5%" }}>
            <div className="-translate-x-1/2 -translate-y-1/2">
              <div className="h-3.5 w-3.5 bg-primary" />
            </div>
            <div className="map-pin-label map-pin-label-dark absolute left-3 -top-4">
              Totem Park <span className="opacity-70">· 24 min</span>
            </div>
          </div>
        </>
      )}
      {!showRoute && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-4 w-4 rounded-full border-[3px] border-screen bg-annotate shadow-md" />
        </div>
      )}
    </div>
  );
}

const avatarTone = {
  1: "bg-avatar-1",
  2: "bg-avatar-2",
  3: "bg-avatar-3",
} as const;

export function Avatar({
  initials,
  tone = 1,
  size = 36,
  className,
}: {
  initials: string;
  tone?: 1 | 2 | 3;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-foreground",
        avatarTone[tone],
        className,
      )}
      style={{ width: size, height: size }}
    >
      {initials}
    </div>
  );
}

export function NewTag({ label = "NEW" }: { label?: string }) {
  return <span className="new-tag">{label}</span>;
}
