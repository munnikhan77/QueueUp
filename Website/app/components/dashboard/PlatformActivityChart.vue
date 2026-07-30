<template>
  <div class="activity-chart">
    <div class="activity-chart__header">
      <div>
        <h3 class="activity-chart__title">{{ title }}</h3>
        <p class="activity-chart__subtitle">{{ subtitle }}</p>
      </div>
      <div class="activity-chart__legend">
        <span class="activity-chart__legend-item">
          <span class="activity-chart__legend-dot activity-chart__legend-dot--online"></span>
          {{ legendOnline }}
        </span>
        <span class="activity-chart__legend-item">
          <span class="activity-chart__legend-dot activity-chart__legend-dot--ingame"></span>
          {{ legendInGame }}
        </span>
      </div>
    </div>
    <div class="activity-chart__body">
      <svg
        ref="chartSvg"
        class="activity-chart__svg"
        :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
        preserveAspectRatio="none"
      >
        <!-- Grid lines -->
        <line
          v-for="(line, i) in gridLines"
          :key="'grid-' + i"
          :x1="chartPadding.left"
          :y1="line.y"
          :x2="svgWidth - chartPadding.right"
          :y2="line.y"
          class="activity-chart__grid-line"
        />

        <!-- Area fills -->
        <defs>
          <linearGradient id="onlineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.02"/>
          </linearGradient>
          <linearGradient id="inGameGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#10b981" stop-opacity="0.02"/>
          </linearGradient>
        </defs>

        <!-- Online area -->
        <path :d="onlineArea" fill="url(#onlineGrad)"/>
        <!-- Online line -->
        <path :d="onlineLine" class="activity-chart__line activity-chart__line--online" fill="none"/>

        <!-- InGame area -->
        <path :d="inGameArea" fill="url(#inGameGrad)"/>
        <!-- InGame line -->
        <path :d="inGameLine" class="activity-chart__line activity-chart__line--ingame" fill="none"/>
      </svg>

      <!-- Y-axis labels -->
      <div class="activity-chart__y-axis">
        <span v-for="(label, i) in yLabels" :key="'y-' + i" class="activity-chart__y-label">
          {{ label }}
        </span>
      </div>

      <!-- X-axis labels -->
      <div class="activity-chart__x-axis">
        <span v-for="(label, i) in xLabels" :key="'x-' + i" class="activity-chart__x-label">
          {{ label }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface DataPoint {
  time: string
  online: number
  inGame: number
}

const props = defineProps<{
  title: string
  subtitle: string
  legendOnline: string
  legendInGame: string
  data: DataPoint[]
}>()

const svgWidth = 700
const svgHeight = 200
const chartPadding = { top: 10, right: 10, bottom: 5, left: 5 }

const maxValue = computed(() => {
  const allValues = props.data.flatMap((d) => [d.online, d.inGame])
  return Math.max(...allValues) * 1.15
})

const yLabels = computed(() => {
  const max = maxValue.value
  const step = max / 4
  return ['16k', '12k', '8k', '4k', '0k']
})

const gridLines = computed(() => {
  const count = 4
  const lines = []
  for (let i = 0; i <= count; i++) {
    lines.push({
      y: chartPadding.top + (i * (svgHeight - chartPadding.top - chartPadding.bottom)) / count,
    })
  }
  return lines
})

const xLabels = computed(() => {
  return props.data.filter((_, i) => i % 2 === 0).map((d) => d.time)
})

function getX(index: number): number {
  const chartWidth = svgWidth - chartPadding.left - chartPadding.right
  return chartPadding.left + (index / (props.data.length - 1)) * chartWidth
}

function getY(value: number): number {
  const chartHeight = svgHeight - chartPadding.top - chartPadding.bottom
  return chartPadding.top + chartHeight - (value / maxValue.value) * chartHeight
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return ''
  let path = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(i + 2, points.length - 1)]
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`
  }
  return path
}

const onlinePoints = computed(() =>
  props.data.map((d, i) => ({ x: getX(i), y: getY(d.online) }))
)
const inGamePoints = computed(() =>
  props.data.map((d, i) => ({ x: getX(i), y: getY(d.inGame) }))
)

const onlineLine = computed(() => buildSmoothPath(onlinePoints.value))
const inGameLine = computed(() => buildSmoothPath(inGamePoints.value))

const onlineArea = computed(() => {
  const pts = onlinePoints.value
  if (!pts.length) return ''
  const bottom = svgHeight - chartPadding.bottom
  return `${buildSmoothPath(pts)} L ${pts[pts.length - 1].x} ${bottom} L ${pts[0].x} ${bottom} Z`
})

const inGameArea = computed(() => {
  const pts = inGamePoints.value
  if (!pts.length) return ''
  const bottom = svgHeight - chartPadding.bottom
  return `${buildSmoothPath(pts)} L ${pts[pts.length - 1].x} ${bottom} L ${pts[0].x} ${bottom} Z`
})
</script>

<style scoped>
.activity-chart {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 20px 24px;
}

.activity-chart__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
}

.activity-chart__title {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2px;
}

.activity-chart__subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.activity-chart__legend {
  display: flex;
  gap: 16px;
}

.activity-chart__legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.55);
}

.activity-chart__legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.activity-chart__legend-dot--online {
  background: #06b6d4;
}

.activity-chart__legend-dot--ingame {
  background: #10b981;
}

.activity-chart__body {
  position: relative;
  padding-left: 32px;
  padding-bottom: 24px;
}

.activity-chart__svg {
  width: 100%;
  height: 180px;
}

.activity-chart__grid-line {
  stroke: rgba(255, 255, 255, 0.06);
  stroke-width: 1;
}

.activity-chart__line {
  stroke-width: 2;
}

.activity-chart__line--online {
  stroke: #06b6d4;
}

.activity-chart__line--ingame {
  stroke: #10b981;
}

.activity-chart__y-axis {
  position: absolute;
  top: 0;
  left: 0;
  height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 4px 0;
}

.activity-chart__y-label {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.3);
}

.activity-chart__x-axis {
  position: absolute;
  bottom: 0;
  left: 32px;
  right: 0;
  display: flex;
  justify-content: space-between;
}

.activity-chart__x-label {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.3);
}
</style>
