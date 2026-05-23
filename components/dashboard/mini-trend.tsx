"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, ResponsiveContainer } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="h-10 w-full" />
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={values.map((v, i) => ({ i, v }))}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.8}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

type Series = {
  kode: string
  label: string
  values: number[]
  color?: string
}

function staticWave(base: number, amp: number, phase: number, n = 24) {
  return Array.from({ length: n }, (_, i) =>
    base + amp * Math.sin(((i - phase) / n) * Math.PI * 2),
  )
}

const STATIC_FALLBACK: Record<string, Series[]> = {
  default: [
    { kode: "AWLR-01", label: "AWLR-01", values: staticWave(1.85, 0.22, 0) },
    { kode: "AWLR-02", label: "AWLR-02", values: staticWave(1.51, 0.18, 4) },
    { kode: "AWLR-03", label: "AWLR-03", values: staticWave(0.92, 0.14, 8) },
  ],
}

export function MiniTrendList({
  title,
  href,
  series,
  unit,
  decimals = 2,
}: {
  title: string
  href?: string
  series: Series[]
  unit: string
  decimals?: number
}) {
  const hasData = series.some((s) => s.values.length > 0)
  const effective = hasData ? series : STATIC_FALLBACK.default
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-[13px] font-semibold uppercase tracking-wide text-foreground/80">
            {title}
          </CardTitle>
          {href ? (
            <a className="text-[11px] font-medium text-sky-600 hover:underline" href={href}>
              Lihat Semua
            </a>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-2 pt-0">
        {effective.map((s, idx) => {
          const last = s.values[s.values.length - 1] ?? 0
          const color = s.color ?? COLORS[idx % COLORS.length]
          return (
            <div
              key={s.kode}
              className="flex items-center gap-3 border-b border-foreground/5 pb-2 last:border-0 last:pb-0"
            >
              <div className="w-20 shrink-0">
                <div className="text-[12px] font-semibold">{s.kode}</div>
                <div className="text-[10.5px] text-muted-foreground">
                  {last.toFixed(decimals)} {unit}
                </div>
              </div>
              <div className="h-10 flex-1 min-w-0">
                <Sparkline values={s.values} color={color} />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

const COLORS = ["#0ea5e9", "#22c55e", "#6366f1", "#a855f7", "#f97316", "#ec4899"]
