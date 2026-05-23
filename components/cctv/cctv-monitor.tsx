"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import {
  ActivityIcon,
  AlertTriangleIcon,
  CameraIcon,
  CircleIcon,
  ExpandIcon,
  EyeIcon,
  FilterIcon,
  HardDriveIcon,
  MapPinIcon,
  Maximize2Icon,
  PauseIcon,
  PlayIcon,
  RadioIcon,
  RotateCcwIcon,
  SearchIcon,
  SettingsIcon,
  VideoIcon,
  VolumeXIcon,
  WifiIcon,
  WifiOffIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type CamStatus = "online" | "offline" | "recording" | "warning"
type CamType = "Pintu Air" | "Intake" | "Saluran" | "Bendung" | "Pelimpah"

export type Cctv = {
  id: string
  kode: string
  nama: string
  lokasi: string
  ip: string
  jenis: CamType
  status: CamStatus
  resolusi: string
  fps: number
  bitrateMbps: number
  uptimeJam: number
  storageGb: number
  storageMaxGb: number
  motionScore: number
  lastEvent: string
  recordingHours: number
  thumb: string
  ptz: boolean
  audio: boolean
  nightVision: boolean
}

type Event = {
  id: string
  waktu: string
  kamera: string
  jenis: "Motion" | "Tampering" | "Offline" | "Threshold" | "AI"
  severity: "info" | "warning" | "critical"
  pesan: string
}

const STATUS_STYLE: Record<CamStatus, { dot: string; label: string; text: string; bg: string }> = {
  online: {
    dot: "bg-emerald-500",
    label: "ONLINE",
    text: "text-emerald-700 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  recording: {
    dot: "bg-rose-500 animate-pulse",
    label: "REC",
    text: "text-rose-700 dark:text-rose-400",
    bg: "bg-rose-500/10",
  },
  warning: {
    dot: "bg-amber-500",
    label: "WARNING",
    text: "text-amber-700 dark:text-amber-400",
    bg: "bg-amber-500/10",
  },
  offline: {
    dot: "bg-slate-400",
    label: "OFFLINE",
    text: "text-slate-600 dark:text-slate-400",
    bg: "bg-slate-500/10",
  },
}

export function CctvMonitor({ cameras, events }: { cameras: Cctv[]; events: Event[] }) {
  const [activeId, setActiveId] = useState<string>(cameras[0]?.id ?? "")
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | CamStatus>("all")
  const [playing, setPlaying] = useState(true)
  const [now, setNow] = useState<string>("--:--:--")

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setNow(
        `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(
          d.getSeconds(),
        ).padStart(2, "0")}`,
      )
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const filtered = useMemo(() => {
    return cameras.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false
      if (!search) return true
      const q = search.toLowerCase()
      return (
        c.nama.toLowerCase().includes(q) ||
        c.kode.toLowerCase().includes(q) ||
        c.lokasi.toLowerCase().includes(q) ||
        c.ip.includes(q)
      )
    })
  }, [cameras, search, statusFilter])

  const active = cameras.find((c) => c.id === activeId) ?? cameras[0]

  const kpis = useMemo(() => {
    const total = cameras.length
    const online = cameras.filter((c) => c.status === "online" || c.status === "recording").length
    const rec = cameras.filter((c) => c.status === "recording").length
    const off = cameras.filter((c) => c.status === "offline").length
    const warn = cameras.filter((c) => c.status === "warning").length
    const storage = cameras.reduce((acc, c) => acc + c.storageGb, 0)
    const storageMax = cameras.reduce((acc, c) => acc + c.storageMaxGb, 0)
    const motion = Math.round(
      cameras.reduce((acc, c) => acc + c.motionScore, 0) / Math.max(1, cameras.length),
    )
    return { total, online, rec, off, warn, storage, storageMax, motion }
  }, [cameras])

  return (
    <div className="flex flex-col gap-4">
      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          icon={<CameraIcon className="size-4" />}
          label="Total Kamera"
          value={String(kpis.total)}
          tone="sky"
        />
        <KpiCard
          icon={<WifiIcon className="size-4" />}
          label="Online"
          value={`${kpis.online}/${kpis.total}`}
          tone="emerald"
        />
        <KpiCard
          icon={<RadioIcon className="size-4" />}
          label="Recording"
          value={String(kpis.rec)}
          tone="rose"
          pulse
        />
        <KpiCard
          icon={<AlertTriangleIcon className="size-4" />}
          label="Warning"
          value={String(kpis.warn)}
          tone="amber"
        />
        <KpiCard
          icon={<WifiOffIcon className="size-4" />}
          label="Offline"
          value={String(kpis.off)}
          tone="slate"
        />
        <KpiCard
          icon={<HardDriveIcon className="size-4" />}
          label="Storage NVR"
          value={`${kpis.storage} / ${kpis.storageMax} GB`}
          tone="violet"
        />
      </div>

      {/* Main viewer + camera list */}
      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        {/* Left: featured camera */}
        <Card className="overflow-hidden p-0">
          <CardHeader className="border-b border-foreground/5 px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className={cn("inline-flex size-2.5 rounded-full", STATUS_STYLE[active.status].dot)} />
                <div className="grid leading-tight">
                  <CardTitle className="text-[13px] font-semibold uppercase tracking-[0.1em]">
                    {active.nama}
                  </CardTitle>
                  <span className="text-[11px] text-muted-foreground">
                    {active.kode} · {active.lokasi} · {active.ip}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge variant="outline" className="gap-1 text-[10px]">
                  <CircleIcon className="size-2 fill-current" /> {active.resolusi}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {active.fps} fps
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {active.bitrateMbps.toFixed(1)} Mbps
                </Badge>
                {active.ptz ? (
                  <Badge variant="outline" className="text-[10px]">
                    PTZ
                  </Badge>
                ) : null}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative aspect-video w-full bg-black">
              {active.status === "offline" ? (
                <div className="flex h-full w-full items-center justify-center bg-slate-900 text-slate-500">
                  <div className="flex flex-col items-center gap-2">
                    <WifiOffIcon className="size-10" />
                    <span className="text-sm font-medium">Sinyal kamera terputus</span>
                    <span className="text-[11px]">Cek koneksi NVR / power kamera</span>
                  </div>
                </div>
              ) : (
                <Image
                  alt={active.nama}
                  src={active.thumb}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1024px"
                  className="object-cover"
                  priority
                />
              )}

              {/* Overlay: top bar */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
                <div className="flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
                  <span className={cn("inline-flex size-2 rounded-full", STATUS_STYLE[active.status].dot)} />
                  {STATUS_STYLE[active.status].label}
                  {active.status === "recording" ? (
                    <span className="ml-1 tabular-nums">{now}</span>
                  ) : null}
                </div>
                <div className="rounded-md bg-black/60 px-2 py-1 text-[10.5px] font-medium text-white backdrop-blur tabular-nums">
                  {active.ip} · CH-{active.kode.split("-").pop()}
                </div>
              </div>

              {/* Overlay: bottom-left timestamp */}
              <div className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-mono text-white backdrop-blur">
                {todayLabel()} {now} WIB
              </div>

              {/* Overlay: bottom-right corner location */}
              <div className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                {active.lokasi}
              </div>

              {/* Overlay: control bar (interactive) */}
              <div className="absolute inset-x-0 bottom-12 flex justify-center">
                <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2 py-1 text-white backdrop-blur">
                  <CtrlBtn icon={<RotateCcwIcon className="size-3.5" />} label="Reset" />
                  <CtrlBtn
                    icon={
                      playing ? (
                        <PauseIcon className="size-3.5" />
                      ) : (
                        <PlayIcon className="size-3.5" />
                      )
                    }
                    label={playing ? "Pause" : "Play"}
                    onClick={() => setPlaying((p) => !p)}
                  />
                  <CtrlBtn icon={<VolumeXIcon className="size-3.5" />} label="Audio" />
                  <CtrlBtn icon={<EyeIcon className="size-3.5" />} label="Snapshot" />
                  <CtrlBtn icon={<Maximize2Icon className="size-3.5" />} label="Full" />
                  <CtrlBtn icon={<SettingsIcon className="size-3.5" />} label="Settings" />
                </div>
              </div>

              {/* Crosshair */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="size-16 rounded-full border border-white/15" />
                <div className="absolute h-px w-16 bg-white/15" />
                <div className="absolute h-16 w-px bg-white/15" />
              </div>
            </div>

            {/* Detail strip under viewer */}
            <div className="grid grid-cols-2 gap-px border-t border-foreground/5 bg-foreground/5 text-[11px] md:grid-cols-4">
              <StatCell label="Uptime" value={`${active.uptimeJam.toFixed(1)} jam`} />
              <StatCell label="Rekaman" value={`${active.recordingHours.toFixed(1)} jam`} />
              <StatCell
                label="Storage"
                value={`${active.storageGb} / ${active.storageMaxGb} GB`}
              />
              <StatCell label="Motion Score" value={`${active.motionScore} / 100`} />
            </div>
          </CardContent>
        </Card>

        {/* Right: camera list */}
        <Card className="flex max-h-[640px] flex-col overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-[13px] font-semibold uppercase tracking-wide">
                Daftar Kamera
              </CardTitle>
              <Badge variant="outline" className="text-[10px]">
                {filtered.length} kamera
              </Badge>
            </div>
            <div className="mt-2 flex items-center gap-1">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-2 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="h-8 pl-7 text-[12px]"
                  placeholder="Cari kamera / IP / lokasi…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Button variant="outline" size="sm" className="h-8 px-2">
                <FilterIcon className="size-3.5" />
              </Button>
            </div>
            <div className="mt-2 flex gap-1 text-[11px]">
              {(["all", "recording", "online", "warning", "offline"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={cn(
                    "rounded-full border px-2 py-0.5 capitalize transition",
                    statusFilter === s
                      ? "border-sky-500 bg-sky-500/10 text-sky-700 dark:text-sky-300"
                      : "border-foreground/10 text-muted-foreground hover:bg-muted",
                  )}
                >
                  {s === "all" ? "Semua" : s}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto px-2 pt-0">
            <ul className="space-y-1">
              {filtered.map((c) => {
                const isActive = c.id === active.id
                const ss = STATUS_STYLE[c.status]
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(c.id)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-md border p-1.5 text-left transition",
                        isActive
                          ? "border-sky-500 bg-sky-50 dark:bg-sky-500/10"
                          : "border-transparent hover:bg-muted",
                      )}
                    >
                      <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded bg-slate-900">
                        {c.status !== "offline" ? (
                          <Image
                            alt={c.nama}
                            src={c.thumb}
                            fill
                            sizes="80px"
                            className="object-cover opacity-90"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-slate-500">
                            <WifiOffIcon className="size-4" />
                          </div>
                        )}
                        <span
                          className={cn(
                            "absolute left-1 top-1 inline-flex size-1.5 rounded-full",
                            ss.dot,
                          )}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1">
                          <span className="truncate text-[12px] font-semibold">{c.nama}</span>
                        </div>
                        <div className="truncate text-[10.5px] text-muted-foreground">
                          {c.kode} · {c.jenis}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5">
                          <span className={cn("text-[9.5px] font-semibold uppercase", ss.text)}>
                            {ss.label}
                          </span>
                          <span className="text-[9.5px] text-muted-foreground">
                            · {c.resolusi}
                          </span>
                        </div>
                      </div>
                      <ExpandIcon className="size-3.5 text-muted-foreground" />
                    </button>
                  </li>
                )
              })}
              {filtered.length === 0 ? (
                <li className="px-2 py-6 text-center text-[12px] text-muted-foreground">
                  Tidak ada kamera yang cocok.
                </li>
              ) : null}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Wall: 3x2 grid */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-[13px] font-semibold uppercase tracking-wide">
              CCTV Wall — Multi View
            </CardTitle>
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <span className="inline-flex size-2 rounded-full bg-emerald-500" />
              Auto refresh 5 detik
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {cameras.slice(0, 6).map((c) => {
              const ss = STATUS_STYLE[c.status]
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className="group relative aspect-video overflow-hidden rounded-md border border-foreground/10 bg-black text-left"
                >
                  {c.status !== "offline" ? (
                    <Image
                      alt={c.nama}
                      src={c.thumb}
                      fill
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-500">
                      <WifiOffIcon className="size-8" />
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-1.5">
                    <span className="inline-flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-[9.5px] font-semibold text-white backdrop-blur">
                      <span className={cn("size-1.5 rounded-full", ss.dot)} />
                      {ss.label}
                    </span>
                    <span className="rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-medium text-white backdrop-blur">
                      CH-{c.kode.split("-").pop()}
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                    <div className="text-[11px] font-semibold text-white">{c.nama}</div>
                    <div className="flex items-center justify-between text-[9.5px] text-white/75">
                      <span>{c.lokasi}</span>
                      <span className="font-mono">{c.ip}</span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Bottom: events + status */}
      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-[13px] font-semibold uppercase tracking-wide">
                Log Kejadian CCTV
              </CardTitle>
              <Badge variant="outline" className="gap-1 text-[10px]">
                <ActivityIcon className="size-3" /> 24 jam terakhir
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="overflow-hidden rounded-md border border-foreground/5">
              <table className="w-full text-[11.5px]">
                <thead className="bg-muted/60 text-[10px] uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 text-left">Waktu</th>
                    <th className="px-3 py-2 text-left">Kamera</th>
                    <th className="px-3 py-2 text-left">Jenis</th>
                    <th className="px-3 py-2 text-left">Pesan</th>
                    <th className="px-3 py-2 text-right">Severity</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.id} className="border-t border-foreground/5">
                      <td className="px-3 py-2 font-mono text-[11px] tabular-nums">{e.waktu}</td>
                      <td className="px-3 py-2 font-medium">{e.kamera}</td>
                      <td className="px-3 py-2">
                        <Badge variant="outline" className="text-[10px]">
                          {e.jenis}
                        </Badge>
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">{e.pesan}</td>
                      <td className="px-3 py-2 text-right">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px]",
                            e.severity === "critical" &&
                              "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-400",
                            e.severity === "warning" &&
                              "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400",
                            e.severity === "info" &&
                              "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-400",
                          )}
                        >
                          {e.severity}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[13px] font-semibold uppercase tracking-wide">
              Status NVR & Storage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0 text-[12px]">
            <NvrRow
              nama="NVR-CBD-01 (Cibendung)"
              ip="192.168.1.100"
              channels="8 / 16"
              storage={68}
              uptime="42 hari"
              status="online"
            />
            <NvrRow
              nama="NVR-CBD-02 (Intake Kiri)"
              ip="192.168.1.101"
              channels="4 / 8"
              storage={31}
              uptime="18 hari"
              status="online"
            />
            <NvrRow
              nama="NVR-BD-03 (Bendung Utama)"
              ip="192.168.1.102"
              channels="6 / 8"
              storage={89}
              uptime="9 hari"
              status="warning"
            />
            <div className="rounded-md border border-foreground/5 bg-muted/30 p-3 text-[11px]">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-semibold">Bandwidth Total Aktif</span>
                <span className="font-mono tabular-nums">
                  {cameras
                    .filter((c) => c.status !== "offline")
                    .reduce((acc, c) => acc + c.bitrateMbps, 0)
                    .toFixed(1)}{" "}
                  Mbps
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 to-emerald-500"
                  style={{
                    width: `${Math.min(
                      100,
                      (cameras
                        .filter((c) => c.status !== "offline")
                        .reduce((acc, c) => acc + c.bitrateMbps, 0) /
                        100) *
                        100,
                    )}%`,
                  }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                <span>0 Mbps</span>
                <span>Kapasitas uplink 100 Mbps</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPinIcon className="size-3.5" />
          Daerah Irigasi Cibendung · Total {cameras.length} kamera dari 3 NVR
        </div>
        <div className="flex items-center gap-3">
          <span>
            <VideoIcon className="mr-1 inline size-3" />
            Stream RTSP via ONVIF
          </span>
          <span className="font-mono tabular-nums">{now}</span>
        </div>
      </div>
    </div>
  )
}

function KpiCard({
  icon,
  label,
  value,
  tone,
  pulse,
}: {
  icon: React.ReactNode
  label: string
  value: string
  tone: "sky" | "emerald" | "rose" | "amber" | "slate" | "violet"
  pulse?: boolean
}) {
  const map: Record<string, string> = {
    sky: "from-sky-500/15 to-sky-500/0 text-sky-700 dark:text-sky-300 border-sky-500/30",
    emerald:
      "from-emerald-500/15 to-emerald-500/0 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    rose: "from-rose-500/15 to-rose-500/0 text-rose-700 dark:text-rose-300 border-rose-500/30",
    amber: "from-amber-500/15 to-amber-500/0 text-amber-700 dark:text-amber-300 border-amber-500/30",
    slate: "from-slate-500/10 to-slate-500/0 text-slate-700 dark:text-slate-300 border-slate-500/30",
    violet:
      "from-violet-500/15 to-violet-500/0 text-violet-700 dark:text-violet-300 border-violet-500/30",
  }
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border bg-gradient-to-br p-3",
        map[tone],
      )}
    >
      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wide">
        {icon}
        {label}
        {pulse ? (
          <span className="ml-auto inline-flex size-2 rounded-full bg-rose-500 animate-pulse" />
        ) : null}
      </div>
      <div className="mt-1 text-xl font-bold tabular-nums">{value}</div>
    </div>
  )
}

function CtrlBtn({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 hover:text-white"
    >
      {icon}
    </button>
  )
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-background px-3 py-2">
      <div className="text-[9.5px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="text-[12.5px] font-semibold tabular-nums">{value}</div>
    </div>
  )
}

function NvrRow({
  nama,
  ip,
  channels,
  storage,
  uptime,
  status,
}: {
  nama: string
  ip: string
  channels: string
  storage: number
  uptime: string
  status: "online" | "warning" | "offline"
}) {
  const tone =
    status === "online"
      ? "bg-emerald-500"
      : status === "warning"
        ? "bg-amber-500"
        : "bg-slate-400"
  const bar =
    storage > 85 ? "bg-rose-500" : storage > 70 ? "bg-amber-500" : "bg-emerald-500"
  return (
    <div className="rounded-md border border-foreground/5 p-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={cn("inline-flex size-2 rounded-full", tone)} />
          <span className="text-[12.5px] font-semibold">{nama}</span>
        </div>
        <span className="font-mono text-[10.5px] text-muted-foreground">{ip}</span>
      </div>
      <div className="mt-1 flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>Channel {channels}</span>
        <span>Uptime {uptime}</span>
      </div>
      <div className="mt-2">
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-muted-foreground">Storage</span>
          <span className="font-mono tabular-nums">{storage}%</span>
        </div>
        <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-foreground/10">
          <div className={cn("h-full transition-all", bar)} style={{ width: `${storage}%` }} />
        </div>
      </div>
    </div>
  )
}

function todayLabel() {
  const d = new Date()
  const dd = String(d.getDate()).padStart(2, "0")
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const yy = d.getFullYear()
  return `${yy}-${mm}-${dd}`
}
