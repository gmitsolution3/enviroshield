import Image from "next/image";
import { StaggerItem } from "../../animations/reveal";
import { HEX_CLIP } from "./clients.data";

export function CentralHexagon() {
  return (
    <StaggerItem>
      <div
        className="relative shrink-0 drop-shadow-[0_28px_44px_rgba(0,51,78,0.35)] transition-transform duration-500 hover:scale-[1.03]"
        style={{
          width: "calc(var(--hw) * 2.3)",
          height: "calc(var(--hw) * 2.3 * 1.1547)",
        }}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br from-white/50 via-white/10 to-[#9bcfff]/60 ${HEX_CLIP}`}
        >
          <div
            className={`absolute inset-[1.5px] overflow-hidden bg-gradient-to-b from-[#0b1b2b] via-navy to-[#041423] ${HEX_CLIP}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(1,110,220,0.55)_0%,rgba(1,110,220,0.15)_40%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(155,207,255,0.16)_0%,transparent_55%)]"
            />

            <div className="relative z-10 flex h-full w-full flex-col items-center justify-center text-center">
              <Image
                src="/images/logo.png"
                alt="EnviroShield"
                width={120}
                height={120}
                priority
                className="h-auto w-[34%] drop-shadow-[0_6px_16px_rgba(155,207,255,0.45)]"
              />
              <span className="mt-[5%] text-[clamp(11px,1.5vw,19px)] font-black tracking-tight text-white">
                EnviroShield
              </span>
              <span className="text-[clamp(7px,0.8vw,11px)] font-bold uppercase tracking-[0.2em] text-paste">
                Pvt. Ltd.
              </span>
            </div>
          </div>
        </div>
      </div>
    </StaggerItem>
  );
}
