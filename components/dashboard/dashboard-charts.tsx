"use client"

import { useEffect, useState } from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TrendDebit, TrendMukaAir } from "@/lib/types"

function useMounted() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}

const COLORS = ["#22c55e", "#0ea5e9", "#1e40af", "#a855f7", "#f97316", "#ec4899"]

type SeriesMukaAir = { titikKode: string; titikNama: string; data: TrendMukaAir[] }
type SeriesDebit = { titikKode: string; titikNama: string; data: TrendDebit[] }

function mergeByJam<T extends { jam: string }>(
  series: { key: string; data: (T & { value: number })[] }[],
) {
  const map = new Map<string, Record<string, number | string>>()
  for (const s of series) {
    for (const point of s.data) {
      const existing = map.get(point.jam) ?? { jam: point.jam }
      existing[s.key] = point.value
      map.set(point.jam, existing)
    }
  }
  return Array.from(map.values())
}

const STATIC_HOURS = Array.from({ length: 24 }, (_, i) => {
  const h = (i + 1) % 24
  return `${String(h).padStart(2, "0")}:00`
})

const STATIC_MUKA_AIR: { kode: string; nama: string; base: number; amp: number; phase: number }[] = [
  { kode: "AWLR-01", nama: "AWLR Primer Hulu", base: 1.85, amp: 0.25, phase: 0 },
  { kode: "AWLR-02", nama: "AWLR Sekunder", base: 1.45, amp: 0.18, phase: 2 },
  { kode: "AWLR-03", nama: "AWLR Tersier", base: 1.05, amp: 0.12, phase: 5 },
]

const STATIC_DEBIT: { kode: string; nama: string; base: number; amp: number; phase: number }[] = [
  { kode: "FM-01", nama: "Flow Meter Primer", base: 4.2, amp: 0.8, phase: 0 },
  { kode: "FM-02", nama: "Flow Meter Sekunder", base: 2.6, amp: 0.5, phase: 3 },
]

function buildStaticSeries(
  defs: { kode: string; nama: string; base: number; amp: number; phase: number }[],
  key: "tinggiM" | "debitM3s",
) {
  return defs.map((d) => ({
    titikKode: d.kode,
    titikNama: d.nama,
    data: STATIC_HOURS.map((jam, i) => {
      const value =
        d.base + d.amp * Math.sin(((i - d.phase) / STATIC_HOURS.length) * Math.PI * 2)
      return key === "tinggiM"
        ? { recordedAt: "", jam, tinggiM: value, waspadaM: 2.2, siagaM: 2.5, awasM: 2.8 }
        : { recordedAt: "", jam, debitM3s: value, kecepatanMs: null }
    }),
  }))
}

const STATIC_SERIES_MUKA_AIR: SeriesMukaAir[] = buildStaticSeries(
  STATIC_MUKA_AIR,
  "tinggiM",
) as SeriesMukaAir[]
const STATIC_SERIES_DEBIT: SeriesDebit[] = buildStaticSeries(
  STATIC_DEBIT,
  "debitM3s",
) as SeriesDebit[]

function hasData<T extends { data: unknown[] }>(series: T[]) {
  return series.some((s) => s.data.length > 0)
}

export function GrafikMukaAir({ series }: { series: SeriesMukaAir[] }) {
  const mounted = useMounted()
  const effective = hasData(series) ? series : STATIC_SERIES_MUKA_AIR
  const merged = mergeByJam(
    effective.map((s) => ({
      key: s.titikKode,
      data: s.data.map((d) => ({ jam: d.jam, value: d.tinggiM })),
    })),
  )

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-[13px] font-semibold uppercase tracking-wide text-foreground/80">
            Grafik Muka Air (24 Jam)
          </CardTitle>
          <a className="text-[11px] font-medium text-sky-600 hover:underline" href="/muka-air">
            Lihat Detail
          </a>
        </div>
      </CardHeader>
      <CardContent className="h-[210px] px-2 pt-0">
        {!mounted ? null : (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={merged} margin={{ left: 0, right: 8, top: 4, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.18} />
            <XAxis
              dataKey="jam"
              tick={{ fontSize: 10 }}
              interval={Math.max(0, Math.ceil(merged.length / 6) - 1)}
              tickLine={false}
              axisLine={false}
            />
            <YAxis tick={{ fontSize: 10 }} unit=" m" tickLine={false} axisLine={false} width={40} />
            <Tooltip
              contentStyle={{ fontSize: 11, borderRadius: 8 }}
              formatter={(v) => `${Number(v).toFixed(2)} m`}
            />
            <Legend
              wrapperStyle={{ fontSize: 10 }}
              iconType="circle"
              iconSize={8}
              align="center"
              verticalAlign="bottom"
            />
            {effective.map((s, idx) => (
              <Line
                key={s.titikKode}
                type="monotone"
                dataKey={s.titikKode}
                name={s.titikKode}
                stroke={COLORS[idx % COLORS.length]}
                strokeWidth={1.8}
                dot={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}

export function GrafikDebit({ series }: { series: SeriesDebit[] }) {
  const mounted = useMounted()
  const effective = hasData(series) ? series : STATIC_SERIES_DEBIT
  const merged = mergeByJam(
    effective.map((s) => ({
      key: s.titikKode,
      data: s.data.map((d) => ({ jam: d.jam, value: d.debitM3s })),
    })),
  )

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-[13px] font-semibold uppercase tracking-wide text-foreground/80">
            Grafik Debit (24 Jam)
          </CardTitle>
          <a className="text-[11px] font-medium text-sky-600 hover:underline" href="/debit">
            Lihat Detail
          </a>
        </div>
      </CardHeader>
      <CardContent className="h-[210px] px-2 pt-0">
        {!mounted ? null : (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={merged} margin={{ left: 0, right: 8, top: 4, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.18} />
            <XAxis
              dataKey="jam"
              tick={{ fontSize: 10 }}
              interval={Math.max(0, Math.ceil(merged.length / 6) - 1)}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 10 }}
              unit=" m³/dt"
              tickLine={false}
              axisLine={false}
              width={50}
            />
            <Tooltip
              contentStyle={{ fontSize: 11, borderRadius: 8 }}
              formatter={(v) => `${Number(v).toFixed(2)} m³/dt`}
            />
            <Legend
              wrapperStyle={{ fontSize: 10 }}
              iconType="circle"
              iconSize={8}
              align="center"
              verticalAlign="bottom"
            />
            {effective.map((s, idx) => (
              <Line
                key={s.titikKode}
                type="monotone"
                dataKey={s.titikKode}
                name={s.titikKode}
                stroke={COLORS[idx % COLORS.length]}
                strokeWidth={1.8}
                dot={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
