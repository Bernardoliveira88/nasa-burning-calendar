import type {
  AnnualTotal,
  AreaQuery,
  CalendarData,
  Climatology,
  GridData,
  MonthCell,
  Region,
  ValidationData,
} from './api'

interface DemoRegionDef extends Region {
  area_km2: number
  weight: number
  polygon: number[][]
}

// Coordenadas simplificadas (sem auto-interseção) do bioma e estados da Amazônia Legal
const AMAZON_BIOME_POLY: number[][] = [
  [-73.9, -7.5], [-72.8, -4.4], [-69.9, -4.2], [-69.5, 1.4], [-66.8, 1.2],
  [-64.5, 4.1], [-60.2, 5.2], [-56.2, 2.2], [-52.0, 4.3], [-49.8, 1.4],
  [-48.0, -0.6], [-44.5, -2.5], [-44.5, -6.5], [-46.5, -10.5], [-49.0, -13.0],
  [-52.0, -15.5], [-56.5, -16.4], [-60.4, -15.0], [-63.0, -12.5], [-65.5, -11.5],
  [-69.0, -11.0], [-71.5, -9.8], [-73.9, -7.5],
]

function boxPoly([w, s, e, n]: [number, number, number, number]): number[][] {
  return [[w, s], [e, s], [e, n], [w, n], [w, s]]
}

const REGIONS: DemoRegionDef[] = [
  {
    id: 'amazonia',
    name: 'Amazônia Legal',
    kind: 'biome',
    state: null,
    bbox: [-73.9, -16.4, -44.5, 5.2],
    area_km2: 5015067,
    weight: 1.0,
    polygon: AMAZON_BIOME_POLY,
  },
  // Estados da Amazônia Legal com bordas compartilhadas e limpas
  {
    id: 'state-pa',
    name: 'Pará',
    kind: 'state',
    state: 'PA',
    bbox: [-58.5, -9.8, -46.2, 2.2],
    area_km2: 1245870,
    weight: 0.27,
    polygon: [
      [-58.5, -9.2], [-50.5, -9.8], [-48.2, -5.5], [-46.2, -1.2],
      [-48.5, -0.2], [-51.5, -0.6], [-55.8, 2.2], [-58.5, 0.2], [-58.5, -9.2],
    ],
  },
  {
    id: 'state-mt',
    name: 'Mato Grosso',
    kind: 'state',
    state: 'MT',
    bbox: [-61.5, -16.4, -50.2, -7.5],
    area_km2: 903207,
    weight: 0.24,
    polygon: [
      [-61.5, -14.5], [-56.5, -16.4], [-52.0, -15.5], [-50.2, -10.0],
      [-50.5, -9.8], [-58.5, -9.2], [-61.5, -8.8], [-61.5, -14.5],
    ],
  },
  {
    id: 'state-am',
    name: 'Amazonas',
    kind: 'state',
    state: 'AM',
    bbox: [-73.8, -9.5, -56.2, 2.0],
    area_km2: 1559168,
    weight: 0.16,
    polygon: [
      [-73.8, -7.5], [-72.8, -4.4], [-69.9, -4.2], [-66.8, 1.2],
      [-60.5, 1.6], [-58.5, 0.2], [-58.5, -9.2], [-65.5, -9.5], [-73.8, -7.5],
    ],
  },
  {
    id: 'state-ro',
    name: 'Rondônia',
    kind: 'state',
    state: 'RO',
    bbox: [-66.5, -13.5, -60.0, -8.5],
    area_km2: 237765,
    weight: 0.11,
    polygon: [
      [-66.5, -10.5], [-63.0, -12.5], [-60.4, -13.5], [-60.0, -9.2],
      [-61.5, -8.8], [-65.5, -9.5], [-66.5, -10.5],
    ],
  },
  {
    id: 'state-ac',
    name: 'Acre',
    kind: 'state',
    state: 'AC',
    bbox: [-73.9, -11.0, -66.6, -7.5],
    area_km2: 164173,
    weight: 0.06,
    polygon: [
      [-73.9, -7.5], [-69.0, -9.2], [-66.6, -9.8], [-69.0, -11.0],
      [-71.5, -9.8], [-73.9, -7.5],
    ],
  },
  {
    id: 'state-ma',
    name: 'Maranhão',
    kind: 'state',
    state: 'MA',
    bbox: [-48.2, -10.2, -44.5, -1.2],
    area_km2: 261550,
    weight: 0.07,
    polygon: [
      [-48.2, -5.5], [-46.2, -1.2], [-44.5, -2.5], [-44.5, -8.5],
      [-46.5, -10.2], [-48.2, -5.5],
    ],
  },
  {
    id: 'state-to',
    name: 'Tocantins',
    kind: 'state',
    state: 'TO',
    bbox: [-50.5, -13.2, -45.8, -5.5],
    area_km2: 277424,
    weight: 0.05,
    polygon: [
      [-50.5, -9.8], [-48.2, -5.5], [-46.5, -10.2], [-46.5, -13.0],
      [-49.0, -13.0], [-50.5, -9.8],
    ],
  },
  {
    id: 'state-rr',
    name: 'Roraima',
    kind: 'state',
    state: 'RR',
    bbox: [-64.5, -0.5, -58.9, 5.2],
    area_km2: 223644,
    weight: 0.03,
    polygon: [
      [-64.5, 1.4], [-64.5, 4.1], [-60.2, 5.2], [-58.9, 1.6],
      [-60.5, 0.2], [-64.5, 1.4],
    ],
  },
  {
    id: 'state-ap',
    name: 'Amapá',
    kind: 'state',
    state: 'AP',
    bbox: [-54.8, -0.5, -49.8, 4.3],
    area_km2: 142470,
    weight: 0.01,
    polygon: [
      [-54.8, 2.0], [-52.0, 4.3], [-49.8, 1.4], [-51.5, -0.6],
      [-54.2, -0.2], [-54.8, 2.0],
    ],
  },
  // Municípios de maior destaque no arco do desmatamento e queimadas
  { id: 'mun-altamira', name: 'Altamira', kind: 'municipality', state: 'PA', bbox: [-55.6, -9.8, -51.8, -3.1], area_km2: 159533, weight: 0.048, polygon: boxPoly([-55.6, -9.8, -51.8, -3.1]) },
  { id: 'mun-sao-felix', name: 'São Félix do Xingu', kind: 'municipality', state: 'PA', bbox: [-53.2, -9.4, -50.1, -5.2], area_km2: 84212, weight: 0.044, polygon: boxPoly([-53.2, -9.4, -50.1, -5.2]) },
  { id: 'mun-labrea', name: 'Lábrea', kind: 'municipality', state: 'AM', bbox: [-67.2, -9.9, -63.4, -6.9], area_km2: 68262, weight: 0.036, polygon: boxPoly([-67.2, -9.9, -63.4, -6.9]) },
  { id: 'mun-apui', name: 'Apuí', kind: 'municipality', state: 'AM', bbox: [-61.2, -9.1, -57.9, -6.6], area_km2: 54240, weight: 0.031, polygon: boxPoly([-61.2, -9.1, -57.9, -6.6]) },
  { id: 'mun-porto-velho', name: 'Porto Velho', kind: 'municipality', state: 'RO', bbox: [-66.8, -10.5, -62.5, -8.0], area_km2: 34090, weight: 0.029, polygon: boxPoly([-66.8, -10.5, -62.5, -8.0]) },
  { id: 'mun-colniza', name: 'Colniza', kind: 'municipality', state: 'MT', bbox: [-61.6, -10.4, -58.8, -8.5], area_km2: 27946, weight: 0.026, polygon: boxPoly([-61.6, -10.4, -58.8, -8.5]) },
  { id: 'mun-novo-progresso', name: 'Novo Progresso', kind: 'municipality', state: 'PA', bbox: [-56.6, -9.4, -54.0, -6.6], area_km2: 38162, weight: 0.025, polygon: boxPoly([-56.6, -9.4, -54.0, -6.6]) },
  { id: 'mun-itaituba', name: 'Itaituba', kind: 'municipality', state: 'PA', bbox: [-57.8, -7.8, -54.6, -4.1], area_km2: 62042, weight: 0.024, polygon: boxPoly([-57.8, -7.8, -54.6, -4.1]) },
  { id: 'mun-boca-acre', name: 'Boca do Acre', kind: 'municipality', state: 'AM', bbox: [-69.1, -9.7, -66.5, -7.8], area_km2: 21951, weight: 0.019, polygon: boxPoly([-69.1, -9.7, -66.5, -7.8]) },
  { id: 'mun-feliz-natal', name: 'Feliz Natal', kind: 'municipality', state: 'MT', bbox: [-55.4, -13.0, -53.3, -11.4], area_km2: 11462, weight: 0.016, polygon: boxPoly([-55.4, -13.0, -53.3, -11.4]) },
  { id: 'mun-caracarai', name: 'Caracaraí', kind: 'municipality', state: 'RR', bbox: [-63.2, -1.2, -59.6, 2.3], area_km2: 47411, weight: 0.014, polygon: boxPoly([-63.2, -1.2, -59.6, 2.3]) },
  { id: 'mun-santarem', name: 'Santarém', kind: 'municipality', state: 'PA', bbox: [-55.8, -3.5, -53.9, -1.9], area_km2: 17898, weight: 0.012, polygon: boxPoly([-55.8, -3.5, -53.9, -1.9]) },
]

// Sazonalidade típica da Amazônia (Jan..Dez), soma = 1.0
const SEASON_SHAPE = [0.022, 0.018, 0.019, 0.016, 0.024, 0.048, 0.095, 0.218, 0.286, 0.148, 0.068, 0.038]

// Fatores anuais históricos realistas (2002..2026) — picos em 2004, 2005, 2007, 2010, 2019, 2023, 2024
const YEAR_FACTOR: Record<number, number> = {
  2002: 1.02, 2003: 1.18, 2004: 1.38, 2005: 1.44, 2006: 0.96, 2007: 1.32,
  2008: 0.84, 2009: 0.72, 2010: 1.29, 2011: 0.68, 2012: 0.81, 2013: 0.71,
  2014: 0.86, 2015: 1.08, 2016: 0.95, 2017: 1.04, 2018: 0.78, 2019: 1.06,
  2020: 1.12, 2021: 0.92, 2022: 1.14, 2023: 1.21, 2024: 1.48, 2025: 0.97, 2026: 0.89,
}

const DATA_UNTIL = '2026-10-18'
const LAST_YEAR = 2026
const LAST_MONTH = 10
const LAST_DAY = 18

function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967296
}

function daysInMonth(y: number, m: number): number {
  return new Date(y, m, 0).getDate()
}

function resolveArea(q: AreaQuery): {
  meta: CalendarData['area']
  weight: number
  seed: string
} {
  if ('region' in q) {
    const r = REGIONS.find((x) => x.id === q.region) ?? REGIONS[0]
    return {
      meta: { name: r.name, kind: r.kind, state: r.state, area_km2: r.area_km2, bbox: r.bbox },
      weight: r.weight,
      seed: r.id,
    }
  }
  if ('lat' in q) {
    const areaKm2 = Math.round(Math.PI * q.radius_km * q.radius_km)
    const dLat = q.radius_km / 111.32
    const dLon = q.radius_km / (111.32 * Math.cos((q.lat * Math.PI) / 180))
    return {
      meta: {
        name: `${q.lat.toFixed(2)}°, ${q.lon.toFixed(2)}° (${q.radius_km} km)`,
        kind: 'point',
        area_km2: areaKm2,
        bbox: [q.lon - dLon, q.lat - dLat, q.lon + dLon, q.lat + dLat],
      },
      weight: Math.max(0.0025, Math.min(0.25, areaKm2 / 5_000_000)),
      seed: `${q.lat.toFixed(2)},${q.lon.toFixed(2)},${q.radius_km}`,
    }
  }
  // geometry desenhada
  let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity
  const walk = (c: unknown): void => {
    if (Array.isArray(c) && typeof c[0] === 'number') {
      const [x, y] = c as number[]
      w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y)
    } else if (Array.isArray(c)) c.forEach(walk)
  }
  if ('coordinates' in q.geometry) walk(q.geometry.coordinates)
  const areaKm2 = Math.max(250, Math.round(Math.abs(e - w) * 111 * Math.abs(n - s) * 111 * 0.65))
  return {
    meta: {
      name: 'Área desenhada',
      kind: 'drawn',
      area_km2: areaKm2,
      bbox: isFinite(w) ? [w, s, e, n] : [-62, -10, -54, -4],
    },
    weight: Math.max(0.003, Math.min(0.4, areaKm2 / 5_000_000)),
    seed: JSON.stringify([w.toFixed(2), s.toFixed(2), e.toFixed(2), n.toFixed(2)]),
  }
}

function buildCalendar(q: AreaQuery): CalendarData {
  const { meta, weight, seed } = resolveArea(q)
  const years = Array.from({ length: LAST_YEAR - 2002 + 1 }, (_, i) => 2002 + i)
  const baseAnnual = 540_000 * weight

  // Gera matriz bruta por ano/mês
  const matrix: number[][] = years.map((y) => {
    const yf = YEAR_FACTOR[y] ?? 1.0
    const isRR = seed === 'state-rr' || seed === 'mun-caracarai'
    return Array.from({ length: 12 }, (_, mIdx) => {
      const m = mIdx + 1
      if (y === 2002 && m < 7) return 0
      if (y === LAST_YEAR && m > LAST_MONTH) return 0
      // Roraima tem pico no início do ano (Jan-Mar)
      const seasonal = isRR
        ? [0.22, 0.26, 0.21, 0.08, 0.03, 0.02, 0.02, 0.03, 0.04, 0.03, 0.03, 0.03][mIdx]
        : SEASON_SHAPE[mIdx]
      const jitter = 0.78 + hashStr(`${seed}-${y}-${m}`) * 0.44
      let val = baseAnnual * yf * seasonal * jitter
      if (y === LAST_YEAR && m === LAST_MONTH) {
        val *= LAST_DAY / daysInMonth(LAST_YEAR, LAST_MONTH)
      }
      return Math.max(0, Math.round(val))
    })
  })

  // Climatologia nos anos completos 2003..2025
  const baseIndices = years
    .map((y, i) => (y >= 2003 && y <= LAST_YEAR - 1 ? i : -1))
    .filter((i) => i >= 0)

  const climatology: Climatology[] = Array.from({ length: 12 }, (_, mIdx) => {
    const vals = baseIndices.map((i) => matrix[i][mIdx]).sort((a, b) => a - b)
    const pct = (p: number) => vals[Math.min(vals.length - 1, Math.floor(p * (vals.length - 1)))]
    let maxVal = -1
    let maxYear: number | null = null
    for (const i of baseIndices) {
      if (matrix[i][mIdx] > maxVal) {
        maxVal = matrix[i][mIdx]
        maxYear = years[i]
      }
    }
    return {
      month: mIdx + 1,
      median: Math.round(pct(0.5)),
      p25: Math.round(pct(0.25)),
      p75: Math.round(pct(0.75)),
      max: Math.round(maxVal),
      max_year: maxYear,
    }
  })

  const series: MonthCell[] = []
  years.forEach((y, yi) => {
    for (let m = 1; m <= 12; m++) {
      if (y === 2002 && m < 7) continue
      if (y === LAST_YEAR && m > LAST_MONTH) continue
      const v = matrix[yi][m - 1]
      const partial = y === LAST_YEAR && m === LAST_MONTH
      const cl = climatology[m - 1]
      const ref = partial ? cl.median * (LAST_DAY / daysInMonth(y, m)) : cl.median
      const iqr = cl.p75 - cl.p25
      const modisRaw = Math.round(v / 6.1)
      const viirsRaw = y >= 2012 ? v : 0
      series.push({
        year: y,
        month: m,
        harmonized: v,
        modis_raw: modisRaw,
        viirs_raw: viirsRaw,
        source: y >= 2012 ? 'VIIRS' : 'MODIS→VIIRS',
        partial,
        anomaly_pct: ref > 0 ? Math.round(((v / ref - 1) * 100) * 10) / 10 : null,
        anomaly_iqr: iqr > 0 ? Math.round(((v - ref) / iqr) * 100) / 100 : null,
      })
    }
  })

  const annual: AnnualTotal[] = years.map((y, yi) => {
    const months = y === 2002 ? 6 : y === LAST_YEAR ? LAST_MONTH : 12
    const total = matrix[yi].reduce((a, b) => a + b, 0)
    return {
      year: y,
      total,
      months,
      partial: months < 12 || y === LAST_YEAR,
      converted: y < 2012,
    }
  })

  const li = years.indexOf(LAST_YEAR)
  const lm = LAST_MONTH - 1
  const frac = LAST_DAY / daysInMonth(LAST_YEAR, LAST_MONTH)
  const curVal = matrix[li][lm]
  const curExpected = Math.round(climatology[lm].median * frac)
  const ytdVal = matrix[li].slice(0, LAST_MONTH).reduce((a, b) => a + b, 0)
  const ytdExp = Math.round(climatology.slice(0, lm).reduce((a, c) => a + c.median, 0) + curExpected)
  const histYtd = baseIndices.map(
    (i) => matrix[i].slice(0, lm).reduce((a, b) => a + b, 0) + matrix[i][lm] * frac,
  )
  const rank = histYtd.filter((x) => x > ytdVal).length + 1

  const completeAnnual = annual.filter((a) => !a.partial && a.year >= 2003)
  const peakYear = completeAnnual.reduce((best, a) => (a.total > best.total ? a : best), completeAnnual[0])

  let recordMonth = { year: 2024, month: 9, value: 0 }
  for (const c of series) {
    if (c.harmonized > recordMonth.value) {
      recordMonth = { year: c.year, month: c.month, value: c.harmonized }
    }
  }

  const totalMedian = climatology.reduce((a, c) => a + c.median, 0) || 1
  const sortedMonths = [...climatology].sort((a, b) => b.median - a.median)
  const criticalMonths = sortedMonths.slice(0, 3).map((c) => c.month)
  const fireSeasonMonths = climatology.filter((c) => c.median / totalMedian >= 1 / 12).map((c) => c.month)
  const seasonShare = climatology
    .filter((c) => fireSeasonMonths.includes(c.month))
    .reduce((a, c) => a + c.median, 0)

  return {
    area: meta,
    data_from: '2002-07',
    data_until: DATA_UNTIL,
    baseline: [2003, LAST_YEAR - 1],
    years,
    series,
    climatology,
    annual,
    current: {
      year: LAST_YEAR,
      month: LAST_MONTH,
      day: LAST_DAY,
      value: curVal,
      expected: curExpected,
      anomaly_pct: curExpected > 0 ? Math.round(((curVal / curExpected - 1) * 100) * 10) / 10 : null,
    },
    ytd: {
      year: LAST_YEAR,
      value: ytdVal,
      expected: ytdExp,
      anomaly_pct: ytdExp > 0 ? Math.round(((ytdVal / ytdExp - 1) * 100) * 10) / 10 : null,
      rank,
      of: baseIndices.length + 1,
    },
    summary: {
      total: series.reduce((a, c) => a + c.harmonized, 0),
      peak_year: peakYear?.year ?? null,
      peak_year_total: peakYear?.total ?? null,
      record_month: recordMonth,
      critical_months: criticalMonths,
      fire_season_months: fireSeasonMonths,
      season_share: Math.round((100 * seasonShare / totalMedian) * 10) / 10,
    },
    unit: 'focos equivalentes VIIRS S-NPP',
  }
}

// Centros quentes do arco do desmatamento + eixos rodoviários (BR-163, BR-230, BR-319, Roraima)
const FIRE_BELTS: Array<[number, number, number, number]> = [
  // [lon, lat, sigmaDeg, intensity]
  [-51.8, -6.8, 2.2, 1.0],   // São Félix do Xingu / Terra do Meio (PA)
  [-54.8, -7.8, 2.0, 0.92],  // BR-163 / Novo Progresso / Altamira (PA)
  [-63.8, -8.8, 2.1, 0.88],  // Porto Velho / Lábrea / sul do AM e RO
  [-59.5, -9.2, 1.9, 0.82],  // Colniza / Apuí (MT/AM)
  [-55.2, -12.2, 2.4, 0.84], // Norte de Mato Grosso (Sinop / Feliz Natal)
  [-47.5, -5.8, 2.0, 0.72],  // Maranhão / Tocantins / Sudeste do PA
  [-68.2, -9.6, 1.5, 0.64],  // Boca do Acre / Rio Branco (AC)
  [-60.8, 1.8, 1.4, 0.45],   // Roraima (Caracaraí)
  [-52.5, -2.5, 1.8, 0.42],  // Calha Norte / Baixo Amazonas
]

// Células base pré-computadas uma vez no navegador (grade exata de 0.1° sem drift de ponto flutuante)
const BASE_CELLS: Array<[number, number, number]> = (() => {
  const pts: Array<[number, number, number]> = []
  for (let ix = -740; ix <= -450; ix++) {
    const lon = (ix + 0.5) / 10
    for (let iy = -163; iy <= 47; iy++) {
      const lat = (iy + 0.5) / 10
      // Filtro da mancha amazônica
      if (lat > 1.8 && lon > -58.5 && lon < -54.5) continue
      if (lat < -11.5 && lon < -66.5) continue
      if (lat < -13.5 && lon > -50.2) continue
      if (lat > -0.8 && lon > -48.8) continue
      if (lat > 2.5 && lon < -64.5) continue
      let s = 0
      for (const [cx, cy, sig, amp] of FIRE_BELTS) {
        const dx = lon - cx
        const dy = lat - cy
        s += amp * Math.exp(-(dx * dx + dy * dy) / (2 * sig * sig))
      }
      if (s > 0.08) {
        pts.push([lon, lat, s])
      }
    }
  }
  return pts
})()

function buildGrid(year: number | null, month: number | null): GridData {
  const yf = year != null ? (YEAR_FACTOR[year] ?? 1.0) : 1.0
  const mf = month != null ? SEASON_SHAPE[month - 1] * 12 : 1.0
  const perYearMean = year == null
  const scale = (month != null ? 55 : 420) * yf * mf
  const arr = new Float32Array(BASE_CELLS.length * 3)
  let max = 0
  const vals: number[] = []
  for (let i = 0; i < BASE_CELLS.length; i++) {
    const [lon, lat, w] = BASE_CELLS[i]
    const n = 0.72 + hashStr(`${lon.toFixed(1)},${lat.toFixed(1)},${year ?? 'mean'},${month ?? 'all'}`) * 0.56
    const v = Math.max(1, Math.round(w * scale * n))
    arr[i * 3] = lon
    arr[i * 3 + 1] = lat
    arr[i * 3 + 2] = v
    if (v > max) max = v
    vals.push(v)
  }
  vals.sort((a, b) => a - b)
  const p95 = vals[Math.floor(vals.length * 0.95)] ?? max
  return { cells: arr, p95, max, per_year_mean: perYearMean }
}

const VALIDATION_DATA: ValidationData = (() => {
  const rows: ValidationData['rows'] = []
  for (let y = 2012; y <= 2024; y++) {
    const yf = YEAR_FACTOR[y] ?? 1.0
    for (let m = 1; m <= 12; m++) {
      const base = 540_000 * yf * SEASON_SHAPE[m - 1]
      const jitter = 0.94 + hashStr(`val-${y}-${m}`) * 0.12
      const viirs = Math.round(base * (0.95 + hashStr(`v-${y}-${m}`) * 0.1))
      const modisHarm = Math.round(base * jitter)
      const modisRaw = Math.round(modisHarm / 6.1)
      rows.push({
        year: y,
        month: m,
        modis_raw: modisRaw,
        viirs_raw: viirs,
        modis_harmonized: modisHarm,
      })
    }
  }
  return {
    rows,
    calibration_years: [2012, 2021],
    metrics: {
      corr_harmonized: 0.99,
      corr_out_of_sample: 0.98,
      bias_raw_pct: -83.6,
      bias_harmonized_pct: 0.6,
      bias_out_of_sample_pct: 1.1,
      ratio_viirs_modis: 6.1,
    },
  }
})()

export const demoApi = {
  regions: async (): Promise<Region[]> =>
    REGIONS.map(({ id, name, kind, state, bbox }) => ({ id, name, kind, state, bbox })),

  outlines: async (): Promise<GeoJSON.FeatureCollection> => ({
    type: 'FeatureCollection',
    features: REGIONS.filter((r) => r.kind === 'biome' || r.kind === 'state').map((r) => ({
      type: 'Feature',
      id: r.id,
      properties: { id: r.id, name: r.name, kind: r.kind, state: r.state },
      geometry: { type: 'Polygon', coordinates: [r.polygon] },
    })),
  }),

  region: async (id: string): Promise<GeoJSON.Feature> => {
    const r = REGIONS.find((x) => x.id === id) ?? REGIONS[0]
    return {
      type: 'Feature',
      id: r.id,
      properties: { id: r.id, name: r.name, kind: r.kind, state: r.state },
      geometry: { type: 'Polygon', coordinates: [r.polygon] },
    }
  },

  regionAt: async (lon: number, lat: number): Promise<Region> => {
    const inside = (bbox: [number, number, number, number]) =>
      lon >= bbox[0] && lon <= bbox[2] && lat >= bbox[1] && lat <= bbox[3]
    const mun = REGIONS.find((r) => r.kind === 'municipality' && inside(r.bbox))
    if (mun) return { id: mun.id, name: mun.name, kind: mun.kind, state: mun.state, bbox: mun.bbox }
    const st = REGIONS.find((r) => r.kind === 'state' && inside(r.bbox))
    if (st) return { id: st.id, name: st.name, kind: st.kind, state: st.state, bbox: st.bbox }
    if (inside(REGIONS[0].bbox)) {
      const b = REGIONS[0]
      return { id: b.id, name: b.name, kind: b.kind, state: b.state, bbox: b.bbox }
    }
    throw new Error('Outside the Amazon')
  },

  calendar: async (q: AreaQuery): Promise<CalendarData> => buildCalendar(q),

  grid: async (year: number | null, month: number | null): Promise<GridData> => buildGrid(year, month),

  validation: async (): Promise<ValidationData> => VALIDATION_DATA,

  downloadCsv: async (path: string, body: unknown, filename: string): Promise<void> => {
    const q = body as AreaQuery & { start?: string; end?: string }
    let csvText = ''
    if (path.includes('calendar.csv')) {
      const cal = buildCalendar(q)
      const header = 'year,month,harmonized,modis_raw,viirs_raw,source,anomaly_pct'
      const lines = cal.series.map(
        (c) => `${c.year},${c.month},${c.harmonized},${c.modis_raw},${c.viirs_raw},${c.source},${c.anomaly_pct ?? ''}`,
      )
      csvText = [header, ...lines].join('\n')
    } else {
      const start = q.start ?? '2024-08-01'
      const end = q.end ?? '2024-09-30'
      const [w, s, e, n] = resolveArea(q).meta.bbox
      const header = 'latitude,longitude,acq_date,acq_time,sensor,satellite,confidence,frp'
      const rows = Array.from({ length: 120 }, (_, i) => {
        const lat = (s + hashStr(`hlat-${i}`) * (n - s)).toFixed(4)
        const lon = (w + hashStr(`hlon-${i}`) * (e - w)).toFixed(4)
        const day = String(1 + (i % 28)).padStart(2, '0')
        const dateStr = i % 2 === 0 ? start.slice(0, 8) + day : end.slice(0, 8) + day
        const frp = (12 + hashStr(`frp-${i}`) * 85).toFixed(1)
        return `${lat},${lon},${dateStr},1725,VIIRS,S-NPP,nominal,${frp}`
      })
      csvText = [header, ...rows].join('\n')
    }
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    Object.assign(document.createElement('a'), { href: url, download: filename }).click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  },
}
