import { Mail, Github } from "lucide-react";
import { profile } from "../data/profile";
import useTypewriter from "../hooks/useTypewriter";
import { TECH_COLORS, TECH_CURSOR, BTN_PRIMARY } from "../styles/uiStyles";
import ActionPill from "./ActionPill";
import Avatar from "./Avatar";
import {
  SIDEBAR_ASIDE,
  SIDEBAR_ACTIONS,
  SIDEBAR_SUMMARY,
  SECTION_TITLE,
} from "../styles/uiStyles";

export default function Sidebar({ onSelectContact }) {
  const typed = useTypewriter(profile.techRotation, {
    typeSpeed: 90,
    deleteSpeed: 50,
    holdTime: 1000,
    gapTime: 250,
  });

  return (
    <aside className={SIDEBAR_ASIDE}>
      <div className="space-y-4">
        {/* Terminal title bar: the one memorable element */}
        <div
          className="flex items-center gap-1.5 border-b border-white/10 pb-3 font-mono text-xs text-slate-400"
          aria-hidden
        >
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2">joe@portfolio:~$</span>
        </div>

        <div className="aspect-square flex items-center justify-center">
          <Avatar
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            size="full"
            className="scale-105"
            isLCP
          />
        </div>

        <h2 className={SECTION_TITLE}>
          {profile.headlineGreeting}{" "}
          <span className="text-sky-400">{profile.name}</span>
        </h2>

        <p className="inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {profile.availability}
        </p>

        <p className={SIDEBAR_SUMMARY}>{profile.summary}</p>

        <p className="font-mono text-sm md:text-base">
          <span className="text-slate-400">{profile.specialtiesLabel}</span>{" "}
          <span
            className={`font-bold transition-colors duration-300 ${
              TECH_COLORS[typed] || "text-sky-400"
            }`}
          >
            {typed}
          </span>
          <span
            className={`ml-0.5 inline-block w-[1ch] border-r-2 animate-pulse ${
              TECH_CURSOR[typed] || "border-sky-400"
            }`}
            aria-hidden
          />
        </p>

        <div className={SIDEBAR_ACTIONS}>
          <button type="button" onClick={onSelectContact} className={BTN_PRIMARY}>
            <Mail size={16} className="mr-2" />
            {profile.ctas.contact}
          </button>
          <ActionPill href={profile.links.github} Icon={Github}>
            {profile.ctas.github}
          </ActionPill>
        </div>

        <p className="font-mono text-xs text-slate-400">{profile.location}</p>
      </div>
    </aside>
  );
}
