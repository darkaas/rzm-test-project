import Image from "next/image";

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] sm:max-w-[520px] lg:max-w-[560px]">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[55%] z-0 size-[min(100%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ede9fe]/50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[55%] z-0 size-[min(85%,340px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ddd6fe]/40"
      />
      <Image
        src="/hed-img.png"
        alt="لپ‌تاپ، مگافون و نمادهای شبکه‌های اجتماعی"
        width={640}
        height={512}
        priority
        className="relative z-10 h-auto w-full drop-shadow-[0_16px_40px_rgb(0_0_0/0.08)]"
      />
    </div>
  );
}
