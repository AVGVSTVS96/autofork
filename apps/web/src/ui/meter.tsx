import type { ReactNode } from "react";

export const Meter = ({ used, cap }: { used: number; cap: number }) => (
  <span className="meter" aria-hidden="true">
    {used > 0 ? (
      <i style={{ width: `${Math.min(100, cap > 0 ? (used / cap) * 100 : 100)}%` }} />
    ) : null}
  </span>
);

export const Gauge = ({
  value,
  of,
  used,
  cap,
}: {
  value: ReactNode;
  of: string;
  used: number;
  cap: number;
}) => (
  <span className="gauge">
    <span>
      <b>{value}</b> <small>{of}</small>
    </span>
    <Meter used={used} cap={cap} />
  </span>
);
