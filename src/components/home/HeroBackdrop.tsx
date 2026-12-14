"use client";

export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[720px] overflow-hidden select-none"
    >
      {/* Dark theme: Photorealistic alpine twilight panorama */}
      <img
        src="/images/hero-horizon.jpg"
        alt=""
        className="h-full w-full object-cover object-[center_68%] opacity-95 transition-opacity duration-500 [html[data-theme='light']_&]:hidden"
      />

      {/* Light theme: Crisp sunlit morning alpine panorama */}
      <img
        src="/images/hero-horizon-light.jpg"
        alt=""
        className="hidden h-full w-full object-cover object-[center_70%] opacity-95 transition-opacity duration-500 [html[data-theme='light']_&]:block"
      />

      {/* Dark theme: gentle left readability scrim without hiding the alpenglow peaks */}
      <div
        className="absolute inset-0 [html[data-theme='light']_&]:hidden"
        style={{
          background:
            "linear-gradient(90deg, rgba(9, 13, 22, 0.56) 0%, rgba(9, 13, 22, 0.24) 44%, rgba(9, 13, 22, 0.0) 78%)",
        }}
      />

      {/* Dark theme: clean vertical fade only at the bottom edge into #090d16 canvas */}
      <div
        className="absolute inset-0 [html[data-theme='light']_&]:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(9, 13, 22, 0.22) 0%, rgba(9, 13, 22, 0.0) 58%, rgba(9, 13, 22, 0.62) 86%, var(--bg-canvas) 100%)",
        }}
      />

      {/* Light theme: subtle left readability scrim without washing out the peaks */}
      <div
        className="absolute inset-0 hidden [html[data-theme='light']_&]:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(248, 250, 252, 0.52) 0%, rgba(248, 250, 252, 0.22) 45%, rgba(248, 250, 252, 0.0) 80%)",
        }}
      />

      {/* Light theme: clean vertical fade only at the bottom edge into #f8fafc canvas */}
      <div
        className="absolute inset-0 hidden [html[data-theme='light']_&]:block"
        style={{
          background:
            "linear-gradient(180deg, rgba(248, 250, 252, 0.08) 0%, rgba(248, 250, 252, 0.0) 64%, rgba(248, 250, 252, 0.65) 86%, var(--bg-canvas) 100%)",
        }}
      />
    </div>
  );
}
