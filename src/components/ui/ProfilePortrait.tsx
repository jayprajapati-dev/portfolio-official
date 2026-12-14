import Image from "next/image";
import portrait from "@/assets/jay-prajapati.jpeg";
import { profile } from "@/data/profile";

export default function ProfilePortrait({ variant }: { variant: "hero" | "about" }) {
  const isHero = variant === "hero";

  return (
    <figure className={isHero ? "flex w-full max-w-[19rem] items-center gap-4 lg:grid lg:gap-3" : "w-full max-w-[17rem]"}>
      <div className={`rule overflow-hidden rounded-[var(--r-lg)] border bg-paper shadow-[var(--shadow-soft)] ${isHero ? "flex-none p-1" : "p-2"}`}>
        <div className="overflow-hidden rounded-[var(--r-md)]">
          <Image
            src={portrait}
            alt={`${profile.name}, Full-Stack Developer and Aspiring Data Analyst from ${profile.location}`}
            title={`${profile.name} | Full-Stack Developer & Aspiring Data Analyst`}
            sizes={isHero
              ? "(min-width: 1024px) 294px, (min-width: 640px) 72px, 60px"
              : "(min-width: 1024px) 254px, (min-width: 768px) 23vw, 254px"}
            priority={isHero}
            placeholder="blur"
            className={isHero
              ? "aspect-square w-[60px] origin-top translate-x-[3%] scale-[1.06] object-cover object-top sm:w-[72px] lg:aspect-[4/5] lg:w-full"
              : "h-auto w-full origin-top translate-x-[3%] scale-[1.06]"}
          />
        </div>
      </div>
      <figcaption className={isHero ? "min-w-0 lg:border-l-2 lg:border-lime lg:pl-3" : "mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"}>
        <p className="font-display text-sm font-semibold">{profile.name}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--t-muted)]">
          {profile.location}
        </p>
      </figcaption>
    </figure>
  );
}
