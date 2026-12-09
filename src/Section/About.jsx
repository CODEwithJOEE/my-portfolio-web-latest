import MetricCard from "../components/MetricCard";
import {
  SECTION,
  SECTION_TITLE,
  SECTION_SUBTITLE,
  BTN_PRIMARY,
  BTN_SECONDARY,
  CARD,
} from "../styles/uiStyles";

const SERVICES = [
  {
    title: "Business & corporate websites",
    text: "WordPress custom themes with PHP and JavaScript. The same work I do daily at OBI Services.",
  },
  {
    title: "Web apps",
    text: "React and Next.js with Supabase: logins, roles, real-time data. See the Quiz App and Our Diary.",
  },
  {
    title: "Speed & SEO tune-ups",
    text: "Faster load times, better mobile layout, cleaner structure so your site can be found.",
  },
  {
    title: "Design to code",
    text: "Figma or a rough sketch turned into a responsive, accessible page.",
  },
];

export default function About({ onNavigate }) {
  return (
    <div className={SECTION}>
      <header>
        <h2 className={SECTION_TITLE}>About</h2>
        <p className={SECTION_SUBTITLE}>
          I build websites and web apps that load fast and are easy to use,
          for clients and for companies. Currently shipping production
          features at OBI Services.
        </p>
      </header>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">What I can build for you</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className={`${CARD} p-4`}>
              <h4 className="font-semibold text-sky-400">{s.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">What I've shipped</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Maintained and improved{" "}
            <a
              href="https://obi.services/"
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 underline underline-offset-4"
            >
              obi.services
            </a>
            , the corporate site, including SEO and load-time work.
          </li>
          <li>
            Built 8 projects end-to-end, from a Kotlin disaster-response app to
            a MongoDB-backed milk-tea ordering site.
          </li>
          <li>
            Upgraded networks and operating systems across a university campus
            during a 200-hour OJT.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">How I work</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Clarity first:</strong> we agree on the goal before I write
            code.
          </li>
          <li>
            <strong>Ship small:</strong> small, reviewable updates beat
            big-bang launches.
          </li>
          <li>
            <strong>Measure:</strong> if I say "faster," I have a number to
            show it.
          </li>
          <li>
            <strong>Accessible by default:</strong> semantic HTML and keyboard
            support are part of the job.
          </li>
        </ul>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <MetricCard kpi="1+" label="Year Professional" />
        <MetricCard kpi="8+" label="Projects Shipped" />
        <MetricCard kpi="3+" label="Live in Production" />
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <button onClick={() => onNavigate?.("projects")} className={BTN_PRIMARY}>
          See my work
        </button>
        <button onClick={() => onNavigate?.("contact")} className={BTN_SECONDARY}>
          Start a project
        </button>
      </div>
    </div>
  );
}
