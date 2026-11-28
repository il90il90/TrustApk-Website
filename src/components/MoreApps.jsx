import { Section, Kicker } from './Section.jsx'
import { Download as DownloadIcon, Check } from './Icons.jsx'

// The developer's other main apps and the store that holds all of them.
// Names, taglines and descriptions follow the Israel App Manager catalog
// (il90il90/israel-app-manager, catalog/catalog.json).
const STORE_APK = 'https://github.com/il90il90/israel-app-manager/releases/latest/download/IsraelAppManager.apk'
const STORE_REPO = 'https://github.com/il90il90/israel-app-manager'

const storePoints = [
  'Every app with its description, version and what’s new',
  'One-tap install, with a checksum check first',
  'Shows what has an update, and updates one or all',
  'Phones, tablets and Android TV, with the remote',
]

const StoreIcon = (p) => (
  <svg viewBox="18 18 72 72" aria-hidden="true" focusable="false" {...p}>
    <defs>
      <linearGradient id="iamG" gradientUnits="userSpaceOnUse" x1="14" y1="10" x2="96" y2="100">
        <stop offset="0" stopColor="#2F7BFF" />
        <stop offset=".55" stopColor="#4A4FE8" />
        <stop offset="1" stopColor="#7A3CF0" />
      </linearGradient>
      <clipPath id="iamC"><rect x="18" y="18" width="72" height="72" rx="16" /></clipPath>
    </defs>
    <g clipPath="url(#iamC)">
      <rect width="108" height="108" fill="url(#iamG)" />
      <circle cx="54" cy="42" r="60" fill="#fff" fillOpacity=".13" />
      <g transform="translate(54 54) scale(.9) translate(-54 -54)">
        <path fill="#fff" d="M36 31h13a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H36a5 5 0 0 1-5-5V36a5 5 0 0 1 5-5z" />
        <path fill="#fff" fillOpacity=".85" d="M63 31h9a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5V36a5 5 0 0 1 5-5z" />
        <path fill="#fff" fillOpacity=".85" d="M36 58h13a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H36a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z" />
        <path fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" d="M67.5 58.5V72M61 66.5l6.5 6.5 6.5-6.5M60.5 78h14" />
      </g>
    </g>
  </svg>
)

const SeretGramIcon = (p) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...p}>
    <defs>
      <linearGradient id="sgG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5A9BFF" />
        <stop offset="1" stopColor="#2E7DFF" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="11" fill="#0A0C10" />
    <rect x="2.5" y="2.5" width="43" height="43" rx="10.5" fill="none" stroke="#262C38" />
    <path d="M19 14l16 10-16 10z" fill="url(#sgG)" stroke="url(#sgG)" strokeWidth="2.4" strokeLinejoin="round" />
  </svg>
)

const apps = [
  {
    name: 'Touchless',
    url: 'https://touchless.tools',
    site: 'touchless.tools',
    icon: <img src="./touchless.webp" alt="" width="56" height="56" loading="lazy" className="h-14 w-14 rounded-[15px] flex-none object-cover" />,
    tagline: 'Let AI operate your phone, hands-free',
    text: 'Touchless connects AI assistants such as Claude, ChatGPT and Gemini to your Android phone over MCP. The AI can open apps, read the screen, tap and type, send messages, build automations and run whole tasks for you, while you decide what it is allowed to do.',
    chips: ['Phone', 'Tablet', 'Android TV (beta)'],
  },
  {
    name: 'SeretGram',
    url: 'https://seretgram.com',
    site: 'seretgram.com',
    icon: <SeretGramIcon className="h-14 w-14 flex-none" />,
    tagline: 'Your Telegram films as a streaming library',
    text: 'SeretGram turns the films and series in your Telegram chats into a library with posters, cast and genres. Continue where you stopped, watch together with friends, open Live TV, and use the phone as a remote for SeretGram on Android TV.',
    chips: ['Android TV', 'Phone & tablet', 'Windows'],
  },
]

export default function MoreApps() {
  return (
    <Section id="apps" soft>
      <div className="text-center max-w-2xl mx-auto">
        <Kicker>More apps</Kicker>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Meet the other apps</h2>
        <p className="mt-4 text-muted-c leading-relaxed">
          More Android apps from the same developer. Get each one from its own site, or all of them
          from one place with Israel App Manager.
        </p>
        <p className="mt-2 text-xs tracking-wide text-muted-c opacity-80">by Israel</p>
      </div>

      <div className="mt-12 rounded-3xl border border-[#7a5cff]/50 bg-gradient-to-br from-[#4a4fe8]/[0.16] via-[#7a3cf0]/[0.07] to-transparent p-6 sm:p-8 shadow-[0_30px_80px_-40px_rgba(74,79,232,0.6)]">
        <div className="grid gap-6 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_auto] items-center">
          <StoreIcon className="h-20 w-20 rounded-[22px] shadow-[0_0_44px_rgba(74,79,232,0.5)]" />
          <div>
            <span className="inline-block rounded-full border border-[#7a5cff]/40 bg-[#7a5cff]/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#6d4ce0] dark:text-[#c9b8ff]">
              All the apps in one place
            </span>
            <h3 className="mt-2.5 text-2xl font-bold tracking-tight">Israel App Manager</h3>
            <p className="mt-1.5 text-muted-c leading-relaxed max-w-xl">
              One app that downloads, installs and updates all of Israel’s apps: the ones on this page
              and many more.
            </p>
            <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
              {storePoints.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-muted-c">
                  <span className="text-[#7a5cff] mt-0.5 flex-none"><Check width={15} height={15} /></span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 md:col-span-2 lg:col-span-1">
            <a
              href={STORE_APK}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#4f8bff] via-[#4a4fe8] to-[#7a3cf0] text-white font-semibold px-6 py-3.5 shadow-[0_10px_34px_-10px_rgba(74,79,232,0.9)] hover:brightness-110 transition"
            >
              <DownloadIcon width={20} height={20} /> Download APK
            </a>
            <a
              href={STORE_REPO}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center rounded-xl border border-base bg-panel px-6 py-3 font-medium hover:text-brand transition"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>

      <div className="mt-5 grid md:grid-cols-2 gap-5">
        {apps.map((a) => (
          <a
            key={a.name}
            href={a.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex flex-col rounded-2xl border border-base bg-panel p-6 sm:p-7 transition hover:-translate-y-1 hover:border-brand/40"
          >
            <div className="flex items-center gap-4">
              {a.icon}
              <div>
                <h3 className="text-xl font-bold tracking-tight">{a.name}</h3>
                <p className="text-sm font-semibold text-brand">{a.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-sm sm:text-[15px] text-muted-c leading-relaxed">{a.text}</p>
            <div className="mt-4 mb-5 flex flex-wrap gap-2">
              {a.chips.map((c) => (
                <span key={c} className="rounded-full border border-base px-3 py-1 text-xs text-muted-c">{c}</span>
              ))}
            </div>
            <span className="mt-auto text-sm font-bold text-brand">
              Visit {a.site} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </a>
        ))}
      </div>
    </Section>
  )
}
