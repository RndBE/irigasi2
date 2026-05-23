import Image from "next/image"
import {
  ActivityIcon,
  DropletsIcon,
  GaugeIcon,
  MapPinnedIcon,
  RadioTowerIcon,
  ShieldCheckIcon,
  WavesIcon,
  ZapIcon,
} from "lucide-react"

import logoBeacon from "@/logo_beacon.png"
import { LoginForm } from "@/components/login-form"
import { Separator } from "@/components/ui/separator"

export const dynamic = "force-dynamic"

const liveStats = [
  { label: "Sensor aktif", value: "8", suffix: "titik", icon: RadioTowerIcon },
  { label: "Pintu air", value: "5", suffix: "unit", icon: GaugeIcon },
  { label: "Debit rata-rata", value: "12.4", suffix: "m3/d", icon: WavesIcon },
]

export default function LoginPage() {
  return (
    <main className="grid min-h-svh bg-background lg:grid-cols-[0.92fr_1.08fr]">
      <section className="login-form-side relative flex min-h-svh flex-col gap-4 overflow-hidden p-6 md:p-10">
        <div className="relative flex justify-center gap-2 md:justify-start">
          <div className="flex items-center gap-3 font-medium">
            <Image
              alt="Dashboard Pemantauan Irigasi"
              className="h-8 w-auto object-contain"
              priority
              src={logoBeacon}
            />
            <Separator orientation="vertical" className="h-5 data-vertical:self-auto" />
            <span>Dashboard Irigasi</span>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-8">
          <div className="login-auth-card w-full max-w-[420px] rounded-lg border bg-background/92 p-6 shadow-sm backdrop-blur">
            <LoginForm />
          </div>
        </div>
      </section>

      <aside className="login-ops-bg relative isolate hidden min-h-svh overflow-hidden text-white lg:flex lg:flex-col lg:justify-between lg:p-10">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgb(34_211_238_/_0.18)_0%,transparent_24%),linear-gradient(240deg,rgb(16_185_129_/_0.2)_0%,transparent_28%),linear-gradient(180deg,rgb(15_23_42_/_0)_0%,rgb(15_23_42_/_0.42)_100%)]" />

        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-200/24 bg-slate-950/42 px-3 py-2 text-xs font-medium text-cyan-50 shadow-2xl shadow-cyan-950/20 backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
            </span>
            Sistem online
          </div>
          <div className="rounded-lg border border-cyan-200/18 bg-slate-950/36 px-3 py-2 text-xs text-cyan-50/90 backdrop-blur">
            Cisadane Smart Ops
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center py-8">
          <div className="mb-7 max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-cyan-300/30 bg-cyan-300/14 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-50 shadow-lg shadow-cyan-950/20">
              <ShieldCheckIcon className="size-4" />
              Realtime irrigation command
            </div>
            <h2 className="font-heading text-4xl font-semibold leading-tight text-white">
              Dashboard Pemantauan Irigasi
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-cyan-50/76">
              Pantau muka air, debit, pintu air, dan kelembaban tanah dalam satu visual operasi
              yang siap dibaca operator.
            </p>
          </div>

          <div className="relative min-h-[430px]">
            <div className="login-command-card absolute inset-x-4 top-7 overflow-hidden rounded-lg border border-cyan-200/16 bg-slate-950/82 p-4 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-200/70">
                    Peta jaringan air
                  </div>
                  <div className="mt-1 font-heading text-xl font-semibold">Zona distribusi CBL</div>
                </div>
                <div className="rounded-lg border border-emerald-300/28 bg-emerald-300/14 px-3 py-2 text-right">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-emerald-100/70">
                    Normal
                  </div>
                  <div className="text-sm font-semibold text-emerald-100">98.2%</div>
                </div>
              </div>

              <div className="relative h-64 overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgb(8_47_73_/_0.72),rgb(6_78_59_/_0.58)),radial-gradient(circle_at_68%_42%,rgb(125_211_252_/_0.18),transparent_24%)]">
                <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(90deg,rgb(255_255_255_/_0.1)_1px,transparent_1px),linear-gradient(0deg,rgb(255_255_255_/_0.08)_1px,transparent_1px)] [background-size:32px_32px]" />
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  viewBox="0 0 600 280"
                >
                  <defs>
                    <linearGradient id="canal-main" x1="52" x2="548" y1="62" y2="224">
                      <stop stopColor="#7dd3fc" />
                      <stop offset="0.46" stopColor="#38bdf8" />
                      <stop offset="1" stopColor="#34d399" />
                    </linearGradient>
                    <linearGradient id="route-glow" x1="72" x2="520" y1="210" y2="52">
                      <stop stopColor="#fbbf24" />
                      <stop offset="0.5" stopColor="#22d3ee" />
                      <stop offset="1" stopColor="#a7f3d0" />
                    </linearGradient>
                  </defs>
                  <path
                    className="login-coastline"
                    d="M 32 204 C 122 154 172 194 248 142 C 328 88 386 108 466 54 C 512 22 556 28 590 46"
                    stroke="#0f172a"
                    strokeDasharray="10 16"
                    strokeLinecap="round"
                    strokeWidth="18"
                  />
                  <path
                    d="M 46 204 C 132 154 180 192 258 140 C 336 88 392 110 468 58 C 514 26 558 30 588 46"
                    stroke="url(#canal-main)"
                    strokeLinecap="round"
                    strokeWidth="8"
                  />
                  <path
                    className="login-data-route"
                    d="M 74 214 C 156 172 202 202 268 150 C 340 94 392 114 468 64 C 512 36 552 38 582 52"
                    stroke="#ecfeff"
                    strokeDasharray="12 18"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 244 142 C 238 94 202 72 160 54"
                    stroke="#34d399"
                    strokeLinecap="round"
                    strokeWidth="4"
                  />
                  <path
                    d="M 358 98 C 390 144 434 164 506 176"
                    stroke="#22d3ee"
                    strokeLinecap="round"
                    strokeWidth="4"
                  />
                  <path
                    className="login-spark-line"
                    d="M 112 236 C 196 214 260 210 338 178 C 404 150 456 102 526 76"
                    stroke="url(#route-glow)"
                    strokeLinecap="round"
                    strokeWidth="3"
                  />
                  {[
                    [116, 168, "#38bdf8"],
                    [244, 142, "#34d399"],
                    [358, 98, "#fbbf24"],
                    [468, 58, "#38bdf8"],
                    [506, 176, "#34d399"],
                  ].map(([cx, cy, color], index) => (
                    <g key={`${cx}-${cy}`} style={{ animationDelay: `${index * 160}ms` }}>
                      <circle
                        className="login-marker-ping"
                        cx={cx}
                        cy={cy}
                        fill={String(color)}
                        opacity="0.18"
                        r="18"
                      />
                      <circle cx={cx} cy={cy} fill="#020617" r="10" stroke={String(color)} strokeWidth="3" />
                      <circle cx={cx} cy={cy} fill={String(color)} r="4" />
                    </g>
                  ))}
                </svg>

                <div className="absolute left-4 top-4 rounded-lg border border-white/12 bg-slate-950/66 p-3 backdrop-blur">
                  <div className="flex items-center gap-2 text-xs text-slate-200/76">
                    <MapPinnedIcon className="size-4 text-cyan-200" />
                    Node prioritas
                  </div>
                  <div className="mt-2 text-2xl font-semibold">CBL-03</div>
                </div>

                <div className="absolute bottom-4 right-4 w-44 rounded-lg border border-white/12 bg-slate-950/70 p-3 backdrop-blur">
                  <div className="mb-2 flex items-center justify-between text-xs text-slate-200/76">
                    <span>Bukaan pintu</span>
                    <span className="font-semibold text-emerald-200">72%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="login-scan-bar h-full rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-200" />
                  </div>
                </div>
              </div>
            </div>

            <div className="login-side-panel absolute right-0 top-0 w-56 rounded-lg border border-cyan-100/16 bg-slate-900/76 p-4 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-100/70">
                  Telemetri
                </div>
                <ActivityIcon className="size-4 text-emerald-200" />
              </div>
              <div className="space-y-3">
                {[
                  ["Muka air", "1.82 m", "bg-cyan-300", "w-[68%]"],
                  ["Kelembaban", "44%", "bg-emerald-300", "w-[44%]"],
                  ["Risiko", "Rendah", "bg-amber-300", "w-[28%]"],
                ].map(([label, value, color, width]) => (
                  <div className="login-float-row" key={label}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-slate-200/72">{label}</span>
                      <span className="font-semibold text-white">{value}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className={`${width} h-full rounded-full ${color}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="login-alert-strip absolute bottom-0 left-0 right-12 rounded-lg border border-cyan-100/16 bg-slate-900/76 p-4 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
              <div className="grid grid-cols-3 gap-3">
                {liveStats.map((item) => (
                  <div className="rounded-lg border border-white/10 bg-slate-950/64 p-3" key={item.label}>
                    <div className="mb-3 flex items-center justify-between text-xs text-slate-200/72">
                      <span>{item.label}</span>
                      <item.icon className="size-4 text-cyan-200" />
                    </div>
                    <div className="flex items-end gap-1">
                      <span className="text-2xl font-semibold text-white">{item.value}</span>
                      <span className="pb-1 text-xs text-slate-200/68">{item.suffix}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="login-float-card absolute left-1 top-3 flex items-center gap-3 rounded-lg border border-amber-200/32 bg-amber-300/18 px-4 py-3 text-sm shadow-2xl shadow-amber-950/30 backdrop-blur-xl">
              <div className="flex size-9 items-center justify-center rounded-lg bg-amber-200/24 text-amber-50">
                <ZapIcon className="size-5" />
              </div>
              <div>
                <div className="text-xs text-amber-100/70">Alarm terakhir</div>
                <div className="font-semibold text-amber-50">Stabil 14 menit</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-cyan-100/14 bg-slate-950/44 p-3 backdrop-blur">
            <div className="text-xs text-cyan-50/66">Saluran</div>
            <div className="mt-1 text-sm font-semibold">Primer / Sekunder / Tersier</div>
          </div>
          <div className="rounded-lg border border-cyan-100/14 bg-slate-950/44 p-3 backdrop-blur">
            <div className="text-xs text-cyan-50/66">Luas baku</div>
            <div className="mt-1 text-sm font-semibold">850 Ha</div>
          </div>
          <div className="rounded-lg border border-cyan-100/14 bg-slate-950/44 p-3 backdrop-blur">
            <div className="text-xs text-cyan-50/66">Distribusi</div>
            <div className="mt-1 flex items-center gap-2 text-sm font-semibold">
              <DropletsIcon className="size-4 text-cyan-200" />
              Lancar
            </div>
          </div>
        </div>
      </aside>
    </main>
  )
}
