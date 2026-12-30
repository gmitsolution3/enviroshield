import Image from "next/image";
import type { CSSProperties } from "react";
import {
  type ClientPartner,
  getClientShadowClass,
  HEX_CLIP,
  IN_STAGGER,
  OUT_STAGGER,
  type Phase,
} from "./clients.data";

export function HexSpacer() {
  return (
    <div
      aria-hidden="true"
      className="flex-none"
      style={{ width: "var(--hw)", height: "var(--hh)" }}
    />
  );
}

export function PartnerHex({
  client,
  order,
  phase,
}: {
  client: ClientPartner;
  order: number;
  phase: Phase;
}) {
  const shadowClass = getClientShadowClass(client.name);

  return (
    <div
      className={`hex-anim hex-${phase}`}
      style={
        {
          "--di": `${(order * IN_STAGGER).toFixed(3)}s`,
          "--do": `${(order * OUT_STAGGER).toFixed(3)}s`,
        } as CSSProperties
      }
    >
      <div
        title={client.name}
        className={`group relative cursor-pointer transition-all duration-300 hover:z-20 hover:-translate-y-1 hover:scale-[1.07] ${shadowClass}`}
        style={{ width: "var(--hw)", height: "var(--hh)" }}
      >
        <div className={`absolute inset-0 bg-white ${HEX_CLIP}`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-white to-[#f1f5f9]"
          />
          <div className="absolute inset-x-[13%] inset-y-[22%] flex items-center justify-center p-1">
            <Image
              src={client.logo}
              alt={`${client.name} logo`}
              fill
              sizes="(max-width: 640px) 110px, (max-width: 1024px) 150px, 180px"
              quality={95}
              className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
