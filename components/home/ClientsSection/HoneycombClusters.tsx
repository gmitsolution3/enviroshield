import { buildGrid, type ClientPartner, type Phase } from "./clients.data";
import { HexSpacer, PartnerHex } from "./PartnerHex";

export function ClusterPage({
  items,
  side,
  phase,
}: {
  items: ClientPartner[];
  side: "left" | "right";
  phase: Phase;
}) {
  const rows = buildGrid(items, 3, side === "left" ? [2, 1, 0] : [0, 1, 2]);
  const dir = side === "left" ? -1 : 1;

  return (
    <div
      className={`flex flex-none flex-col ${
        side === "left" ? "items-end" : "items-start"
      }`}
      style={{ width: "var(--pw)", height: "var(--ph)" }}
    >
      {rows.map((row, r) => (
        <div
          key={r}
          className="flex"
          style={{
            gap: "var(--hg)",
            marginTop: r === 0 ? 0 : "calc(var(--hh) * -0.25 + var(--hg))",
            transform:
              r % 2 === 1
                ? `translateX(calc(${dir} * (var(--hw) + var(--hg)) / 2))`
                : undefined,
          }}
        >
          {row.map((c, i) => {
            if (!c) return <HexSpacer key={`s-${i}`} />;
            const fromCentre = side === "left" ? row.length - 1 - i : i;
            return (
              <PartnerHex
                key={`${c.name}-${i}`}
                client={c}
                phase={phase}
                order={fromCentre + r * 0.7}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function MobilePage({
  items,
  phase,
}: {
  items: ClientPartner[];
  phase: Phase;
}) {
  const rowCount = Math.min(6, items.length);
  const grid = buildGrid(items, rowCount, [1, 0, 2]);

  return (
    <div
      className="flex flex-none flex-col items-center"
      style={{
        width: "var(--pw)",
        height: `calc(var(--hh) + (var(--hh) * 0.75 + var(--hg)) * ${rowCount - 1})`,
      }}
    >
      {grid.map((row, r) => (
        <div
          key={r}
          className="flex"
          style={{
            gap: "var(--hg)",
            marginTop: r === 0 ? 0 : "calc(var(--hh) * -0.25 + var(--hg))",
            transform: `translateX(calc(${
              r % 2 === 1 ? 1 : -1
            } * (var(--hw) + var(--hg)) / 4))`,
          }}
        >
          {row.map((c, i) =>
            c ? (
              <PartnerHex
                key={`${c.name}-${i}`}
                client={c}
                phase={phase}
                order={r * 0.8 + i * 0.5}
              />
            ) : (
              <HexSpacer key={`s-${i}`} />
            ),
          )}
        </div>
      ))}
    </div>
  );
}
