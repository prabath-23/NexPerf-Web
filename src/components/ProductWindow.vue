<template>
  <div class="product-window">
    <div class="product-canvas">
      <aside class="preview-sidebar" aria-label="Preview navigation">
        <img src="/brand/nexperf-mark.svg" alt="" />
        <span class="sidebar-rule"></span>
        <span class="preview-collapse" aria-hidden="true">
          <ChevronRight :size="21" />
        </span>
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          :class="{ active: activeView === item.id }"
          :aria-label="item.label"
          :title="item.label"
          @click="activeView = item.id"
        >
          <component :is="item.icon" :size="24" aria-hidden="true" />
        </button>
      </aside>

      <section class="preview-workspace">
        <header class="preview-topbar">
          <div>
            <h3>{{ activeMeta.title }}</h3>
            <p>{{ activeMeta.subtitle }}</p>
          </div>
          <div class="preview-runtime">
            <button type="button" class="preview-theme"><span></span> Light</button>
            <div class="runtime-pill">
              <span class="status-badge"><i></i> POLLING</span>
              <div>
                <strong>darwin / arm64</strong>
                <p>Prabaths-MacBook-Air.local</p>
                <p>Updated {{ clock }}</p>
              </div>
            </div>
          </div>
        </header>

        <div
          v-if="!['processes', 'storage', 'shell', 'network', 'diagnostics', 'nexperf', 'settings', 'terminal'].includes(activeView)"
          class="telemetry-board"
        >
          <div>
            <strong>{{ activeMeta.board }}</strong>
            <span>{{ activeMeta.boardSubtitle }}</span>
          </div>
          <button type="button">Widget Library</button>
        </div>

        <div class="preview-switcher">
          <section v-if="activeView === 'overview'" key="overview" class="preview-grid overview-grid">
            <article class="preview-widget runtime-summary">
              <WidgetTitle title="Runtime Summary" text="Overall health, pressure state, and host context." />
              <div class="runtime-summary-body">
                <div>
                  <strong>Prabaths-<br />MacBook-<br />Air.local</strong>
                  <span>darwin / arm64</span>
                </div>
                <TelemetryRing :value="healthScore" label="score" />
              </div>
              <div class="preview-note">
                <strong>{{ recommendation.title }}</strong>
                <span>{{ recommendation.text }}</span>
              </div>
            </article>

            <article class="preview-widget observation-summary">
              <WidgetTitle title="Observation Summary" text="Correlates health, pressure, trend, and workload source." />
              <div class="observation-body">
                <TelemetryRing :value="storageScore" label="storage saturation" storage />
                <div class="signal-stack">
                  <SignalRow
                    v-for="signal in signals"
                    :key="signal.name"
                    :name="signal.name"
                    :state="signal.state"
                    :value="signal.value"
                    :tone="signal.tone"
                  />
                </div>
                <div class="active-processes">
                  <strong>{{ processCount }}</strong>
                  <span>active processes</span>
                  <p>{{ workloadLeader }} leads memory</p>
                </div>
              </div>
              <p class="summary-action">{{ recommendation.action }}</p>
            </article>

            <MetricWidget class="allocation-risk-widget" title="Allocation Risk" :value="allocation" chart />
            <MetricWidget class="storage-saturation-widget" title="Storage Saturation" :value="storageScore" pink />
            <SparkWidget title="CPU Volatility" state="UNSTABLE" :value="cpu" />
            <SparkWidget title="Memory Pressure" state="STABLE" :value="memory" smooth />
            <article class="preview-widget workload-widget">
              <WidgetTitle title="Browser Workload" text="Prominent" />
              <strong>{{ workloadLeader }}</strong>
              <div class="workload-progress"><span :style="{ width: `${Math.min(memory, 92)}%` }"></span></div>
              <div class="preview-chips">
                <span>{{ helperCount }} processes</span>
                <span>{{ memory.toFixed(1) }}% memory</span>
                <span>{{ cpu.toFixed(1) }}% CPU</span>
              </div>
              <small>Google Chrome Helper (Renderer)</small>
            </article>
            <article class="preview-widget developer-load">
              <WidgetTitle title="Developer Load" :text="modeFocus.label" />
              <strong>{{ modeFocus.source }}</strong>
              <div class="tiny-progress"><span :style="{ width: `${modeFocus.value}%` }"></span></div>
            </article>
            <article class="preview-widget workload-attribution">
              <h4>Workload Attribution</h4>
              <div class="attribution-body">
                <div class="attribution-count">
                  <strong>{{ helperCount + 356 }}</strong>
                  <span>tracked processes</span>
                  <p>{{ workloadLeader === 'IDE' ? 'Development' : 'Browser' }} leads by memory</p>
                </div>
                <div class="attribution-list">
                  <div v-for="item in attributionItems" :key="item.name">
                    <span>{{ item.name }}</span>
                    <i><b :style="{ width: `${item.value}%` }"></b></i>
                    <em>{{ item.memory }} MB</em>
                  </div>
                </div>
              </div>
            </article>
            <article class="preview-widget action-card">
              <div class="reasoned-copy">
                <WidgetTitle title="Reasoned Action" text=" " />
                <strong>High disk usage</strong>
                <p>
                  Disk usage is {{ storageScore.toFixed(1) }}% on the root filesystem,
                  which may impact builds, caches, logs, databases, and OS updates.
                </p>
              </div>
              <div class="reasoned-pills">
                <span>CPU {{ cpu.toFixed(1) }}%, recovering</span>
                <span>Memory {{ memory.toFixed(1) }}%, stable</span>
                <span>Disk {{ storageScore.toFixed(1) }}%, sustained pressure</span>
              </div>
            </article>
            <article class="preview-widget storage-growth-card">
              <WidgetTitle title="Storage Growth" text="Flags storage growth velocity and capacity risk." />
              <span>SUSTAINED PRESSURE</span>
              <strong>{{ storageScore.toFixed(1) }}%</strong>
              <div class="tiny-progress danger"><span :style="{ width: `${storageScore}%` }"></span></div>
            </article>
            <article class="preview-widget browser-pressure">
              <WidgetTitle title="Browser Pressure" text="PROMINENT" />
              <strong>{{ workloadLeader }}</strong>
              <p>Browser helpers are sustaining memory pressure.</p>
            </article>
          </section>

          <section v-else-if="activeView === 'processes'" key="processes" class="process-grid">
            <div class="process-panel">
              <header class="process-panel-head">
                <div>
                  <h4>Process Observability</h4>
                  <p>{{ processCount + 95 }} of {{ processCount + 95 }} processes · categorized by workload type</p>
                </div>
                <div class="process-controls">
                  <span>Show</span>
                  <button type="button">All</button>
                  <label>Search processes</label>
                </div>
              </header>

              <div class="process-category-grid">
                <article v-for="category in processCategories" :key="category.name">
                  <span>{{ category.name }}</span>
                  <strong>{{ category.count }}</strong>
                  <em>{{ category.memory }} MB</em>
                </article>
              </div>

              <div class="process-table" role="table" aria-label="Process observability preview">
                <div class="process-table-head" role="row">
                  <span>PID</span>
                  <span>Name</span>
                  <span>Type</span>
                  <span>Memory ↓</span>
                  <span>CPU</span>
                  <span>User</span>
                </div>
                <div
                  v-for="process in processRows"
                  :key="process.pid"
                  :class="['process-table-row', { highlighted: process.highlighted }]"
                  role="row"
                >
                  <span>{{ process.pid }}</span>
                  <strong>{{ process.name }}</strong>
                  <i>{{ process.type }}</i>
                  <span class="process-memory">
                    {{ process.memory }} MB
                    <b><small :style="{ width: `${process.memoryBar}%` }"></small></b>
                  </span>
                  <span>{{ process.cpu }}%</span>
                  <span class="process-user">
                    prabath
                    <em :class="{ warm: process.delta > 0 }">
                      {{ process.delta === 0 ? 'steady' : `mem ${process.delta > 0 ? '+' : ''}${process.delta} MB` }}
                    </em>
                  </span>
                </div>
              </div>

              <section class="process-hierarchy">
                <header>
                  <div>
                    <h4>Process Hierarchy</h4>
                    <p>Grouped by parent process so launch paths are visible</p>
                  </div>
                  <button type="button">Reload</button>
                </header>
                <div class="hierarchy-metrics">
                  <article>
                    <span>Parent groups</span>
                    <strong>22</strong>
                  </article>
                  <article>
                    <span>Child workload</span>
                    <strong>{{ processCount + 82 }}</strong>
                  </article>
                  <article>
                    <span>Mapped memory</span>
                    <strong>8223 MB</strong>
                  </article>
                  <article>
                    <span>Dominant parent</span>
                    <strong>launchd</strong>
                  </article>
                </div>
                <div class="hierarchy-tree">
                  <div class="hierarchy-parent">
                    <strong>launchd</strong>
                    <span>PID 1</span>
                    <em>{{ processCount }} child processes</em>
                  </div>
                  <div v-for="node in hierarchyNodes" :key="node.name" class="hierarchy-node">
                    <div>
                      <strong>{{ node.name }}</strong>
                      <span>{{ node.kind }} · {{ node.age }}</span>
                    </div>
                    <dl>
                      <div><dt>PID</dt><dd>{{ node.pid }}</dd></div>
                      <div><dt>THREADS</dt><dd>{{ node.threads }}</dd></div>
                      <div><dt>MEMORY</dt><dd>{{ node.memory }} MB</dd></div>
                    </dl>
                  </div>
                </div>
              </section>
            </div>
          </section>

          <section v-else-if="activeView === 'storage'" key="storage" class="storage-map-grid">
            <div class="storage-panel">
              <header class="storage-panel-head">
                <div>
                  <h4>Storage Map</h4>
                  <p>/</p>
                </div>
                <button type="button">Rescan</button>
              </header>

              <div class="storage-map-cards">
                <article
                  v-for="item in storageMapItems"
                  :key="item.path"
                  :class="item.tone"
                >
                  <strong>{{ item.name }}</strong>
                  <span>{{ item.size }}</span>
                  <em>{{ item.path }}</em>
                </article>
              </div>

              <div class="storage-tree">
                <header>
                  <strong>/</strong>
                  <span>65 GB scanned · 14 directories</span>
                </header>
                <div
                  v-for="row in storageRows"
                  :key="row.path"
                  :class="['storage-tree-row', { nested: row.nested }]"
                >
                  <div>
                    <strong>{{ row.name }}</strong>
                    <span>directory · {{ row.path }}</span>
                    <p>{{ row.note }}</p>
                  </div>
                  <i><b :style="{ width: `${row.value}%` }"></b></i>
                  <em>{{ row.size }}</em>
                </div>
              </div>
            </div>
          </section>

          <section v-else-if="activeView === 'shell'" key="shell" class="terminal-page-grid">
            <div class="terminal-panel">
              <header class="terminal-panel-head">
                <div>
                  <h4>Terminal</h4>
                  <p>Local command surface with execution history</p>
                </div>
              </header>

              <div class="terminal-tabs" role="tablist" aria-label="Terminal preview tabs">
                <button type="button" class="active">Terminal</button>
                <button type="button">Command history</button>
              </div>

              <section class="terminal-window" aria-label="Terminal preview">
                <header>
                  <span></span>
                  <span></span>
                  <span></span>
                  <strong>~</strong>
                </header>

                <div class="terminal-cwd">
                  <span>cwd</span>
                  <strong>/Users/prabath</strong>
                </div>

                <div class="terminal-output">
                  <p><b>$</b> ps -axo pid,ppid,%cpu,%mem,rss,comm | sort -k3 -nr | head -30</p>
                  <pre>{{ terminalOutput }}</pre>
                  <em>exit 0 · 100ms</em>
                </div>

                <form class="terminal-run" aria-label="Run local command">
                  <span>$</span>
                  <label>nexperf status</label>
                  <button type="button">Run</button>
                </form>
              </section>
            </div>
          </section>

          <section v-else-if="activeView === 'nexperf'" key="nexperf" class="nexperf-page-grid">
            <div class="nexperf-panel">
              <header class="nexperf-panel-head">
                <div>
                  <h4>NexPerf Runtime</h4>
                  <p>Overhead, storage, samples, and API timings</p>
                </div>
                <button type="button">Reload</button>
              </header>

              <div class="runtime-metrics-grid">
                <article class="samples-card">
                  <span>version 0.3.0</span>
                  <strong>{{ storedSamples }}</strong>
                  <p>stored samples · 2.4 MB database</p>
                </article>
                <article>
                  <span>Uptime</span>
                  <strong>{{ runtimeUptime }}s</strong>
                </article>
                <article>
                  <span>Memory</span>
                  <strong>4.8 MB</strong>
                </article>
                <article>
                  <span>Goroutines</span>
                  <strong>14</strong>
                </article>
              </div>

              <div class="api-timing-list">
                <article v-for="endpoint in apiTimings" :key="endpoint.path">
                  <strong>{{ endpoint.path }}</strong>
                  <span>{{ endpoint.calls }} calls</span>
                  <b>avg {{ endpoint.avg }}</b>
                  <em>last {{ endpoint.last }}</em>
                </article>
              </div>
            </div>
          </section>

          <section
            v-else-if="activeView === 'network' || activeView === 'diagnostics'"
            :key="activeView"
            class="quiet-surface-grid"
          >
            <div class="quiet-surface-panel">
              <h4>{{ activeMeta.board }}</h4>
              <p>{{ activeMeta.boardSubtitle }}</p>
              <code>Collector architecture is ready; this surface is intentionally quiet until live signals are available.</code>
            </div>
          </section>

          <section v-else-if="activeView === 'settings'" key="settings" class="settings-page-grid">
            <div class="settings-panel">
              <header class="settings-panel-head">
                <div>
                  <h4>Settings</h4>
                  <p>/Users/prabath/.config/nexperf/config.toml</p>
                </div>
                <button type="button">Save Config</button>
              </header>

              <div class="settings-layout">
                <aside class="runtime-config-card">
                  <h5>Runtime config</h5>
                  <strong>Developer mode</strong>
                  <p>More attention to build caches, package folders, terminals, containers, and IDE workloads.</p>
                  <div>
                    <span>5s sampling</span>
                    <span>3000ms UI refresh</span>
                    <span>24h retention</span>
                    <span>4 level storage scan</span>
                    <span>100 storage rows</span>
                  </div>
                </aside>

                <div class="settings-fields">
                  <fieldset>
                    <legend>Collection</legend>
                    <label v-for="field in collectionSettings" :key="field.label">
                      <span>{{ field.label }} <i>i</i></span>
                      <b>{{ field.value }}</b>
                      <em>{{ field.help }}</em>
                    </label>
                  </fieldset>

                  <fieldset>
                    <legend>Thresholds</legend>
                    <label v-for="field in thresholdSettings" :key="field.label">
                      <span>{{ field.label }} <i>i</i></span>
                      <b>{{ field.value }}</b>
                      <em>{{ field.help }}</em>
                    </label>
                  </fieldset>
                </div>
              </div>
            </div>
          </section>

          <section v-else key="insights" class="insights-page-grid">
            <div class="insights-panel">
              <header class="insights-panel-head">
                <div>
                  <h4>Actionables</h4>
                  <p>Operational next steps staged from runtime, storage, and process pressure</p>
                </div>
                <button type="button">Refresh</button>
              </header>

              <div class="actionable-stack">
                <article v-for="action in actionableItems" :key="action.title">
                  <div>
                    <h5>{{ action.title }}</h5>
                    <strong v-if="action.count">{{ action.count }} OBSERVATIONS</strong>
                    <p>{{ action.text }}</p>
                    <code>{{ action.command }}</code>
                  </div>
                  <div class="action-buttons">
                    <button type="button">{{ action.open }}</button>
                    <button type="button">Stage command</button>
                  </div>
                </article>
              </div>

              <div class="insight-list">
                <article
                  v-for="item in insightItems"
                  :key="item.title"
                  :class="['insight-row', item.tone]"
                >
                  <div class="insight-meta">
                    <span>{{ item.category }}</span>
                    <h5>{{ item.title }}</h5>
                    <p>{{ item.text }}</p>
                    <hr />
                    <strong>RECOMMENDATION</strong>
                    <em>{{ item.recommendation }}</em>
                  </div>
                  <div class="insight-score">
                    <span>{{ clock }}</span>
                    <b>score {{ item.score }}</b>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed, defineComponent, h, onMounted, onUnmounted, ref } from 'vue'
import {
  Activity,
  Check,
  ChevronRight,
  Database,
  GitFork,
  List,
  Mountain,
  Settings,
  Star,
  TerminalSquare,
} from '@lucide/vue'

const activeView = ref('overview')
const tick = ref(0)
const clock = ref('05:48:36')
let timer

const navItems = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'processes', label: 'Processes', icon: List },
  { id: 'storage', label: 'Storage', icon: Database },
  { id: 'terminal', label: 'Insights', icon: Check },
  { id: 'shell', label: 'Terminal', icon: TerminalSquare },
  { id: 'network', label: 'Network', icon: GitFork },
  { id: 'diagnostics', label: 'Diagnostics', icon: Star },
  { id: 'nexperf', label: 'NexPerf', icon: Mountain },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const sectionMeta = {
  overview: {
    title: 'Overview',
    subtitle: 'Live system telemetry and health',
    board: 'Telemetry Board',
    boardSubtitle: 'Live system widgets for health, workload, and history.',
  },
  processes: {
    title: 'Processes',
    subtitle: 'Runtime workload attribution',
    board: 'Process Board',
    boardSubtitle: 'Classified process behavior and leading workload sources.',
  },
  storage: {
    title: 'Storage',
    subtitle: 'Capacity, allocation, and usage history',
    board: 'Storage Intelligence',
    boardSubtitle: 'Large artifacts, caches, build outputs, and saturation risk.',
  },
  shell: {
    title: 'Terminal',
    subtitle: 'Local commands and execution history',
    board: 'Terminal',
    boardSubtitle: 'Local command surface with execution history.',
  },
  nexperf: {
    title: 'NexPerf',
    subtitle: 'Agent status and collector health',
    board: 'NexPerf Runtime',
    boardSubtitle: 'Agent overhead, storage, samples, and API timings.',
  },
  network: {
    title: 'Network',
    subtitle: 'Connectivity signals and interface activity',
    board: 'Network Telemetry',
    boardSubtitle: 'Workspace surface reserved for v0.4 collectors and privileged diagnostics',
  },
  diagnostics: {
    title: 'Diagnostics',
    subtitle: 'Runtime checks and system signals',
    board: 'Diagnostics',
    boardSubtitle: 'Workspace surface reserved for v0.4 collectors and privileged diagnostics',
  },
  settings: {
    title: 'Settings',
    subtitle: 'Sampling, retention, and workspace preferences',
    board: 'Settings',
    boardSubtitle: 'Sampling, retention, thresholds, and runtime preferences.',
  },
  insights: {
    title: 'Insights',
    subtitle: 'System analysis and workload recommendations',
    board: 'Insight Stream',
    boardSubtitle: 'Reasoned actions from local telemetry patterns.',
  },
}

const activeMeta = computed(() => sectionMeta[activeView.value] || sectionMeta.insights)

const wave = computed(() => Math.sin(tick.value / 2.4))
const cpu = computed(() => Math.max(0, 18 + wave.value * 16 + (tick.value % 4) * 3))
const memory = computed(() => 72 + Math.sin(tick.value / 3) * 6)
const allocation = computed(() => 74 + Math.sin(tick.value / 2.6) * 5)
const storageScore = computed(() => 88 + ((tick.value * 2) % 7))
const healthScore = computed(() => Math.round(66 + Math.sin(tick.value / 3.5) * 8))
const processCount = computed(() => 386 + ((tick.value * 7) % 29))
const helperCount = computed(() => 49 + (tick.value % 9))
const workloadLeader = computed(() => (tick.value % 5 > 2 ? 'IDE' : 'Browser'))
const storedSamples = computed(() => 15139 + tick.value * 3)
const runtimeUptime = computed(() => (28.704439917 + tick.value * 1.4).toFixed(9))

const modeFocus = computed(() => ({
  label: activeView.value === 'storage' ? 'SUSTAINED' : 'PROMINENT',
  source: activeView.value === 'storage' ? 'Build cache' : 'IDE',
  value: activeView.value === 'storage' ? 68 : 22,
}))

const signals = computed(() => [
  { name: 'CPU Volatility', state: cpu.value > 34 ? 'BURSTY' : 'STABLE', value: cpu.value, tone: 'blue' },
  { name: 'Allocation Pressure', state: allocation.value > 77 ? 'RISING' : 'STABLE', value: allocation.value, tone: 'green' },
  { name: 'Storage Saturation', state: 'SUSTAINED PRESSURE', value: storageScore.value, tone: 'pink' },
])

const recommendation = computed(() => ({
  title: allocation.value > 77 ? 'Memory Recovery Detected' : 'Workload Stable',
  text: allocation.value > 77
    ? 'Memory pressure is easing, but allocation remains the leading signal.'
    : 'Telemetry is stable across active workload sources.',
  action: 'Review browsers, creative apps, collaboration tools, and background services before memory-heavy work.',
}))

const processes = computed(() => [
  { name: 'Google Chrome Helper', kind: 'Browser renderer', pressure: Math.round(memory.value) },
  { name: 'Code Helper', kind: 'Developer workload', pressure: 54 + (tick.value % 12) },
  { name: 'mediaanalysisd', kind: 'Creator service', pressure: 38 + (tick.value % 16) },
  { name: 'WindowServer', kind: 'System compositor', pressure: 32 + (tick.value % 10) },
])

const processCategories = computed(() => [
  { name: 'Development', count: 33 + (tick.value % 4), memory: 3091 },
  { name: 'Browser', count: 72 + (tick.value % 6), memory: 2424 },
  { name: 'Service', count: 144, memory: 1664 },
  { name: 'Application', count: 216, memory: 1219 },
  { name: 'Media', count: 7, memory: 229 },
])

const processRows = computed(() => [
  { pid: 13317, name: 'Code Helper (Plugin)', type: 'Development', memory: '2001.8', memoryBar: 96, cpu: '16.2', delta: 88 },
  { pid: 34195, name: 'Google Chrome Helper (Renderer)', type: 'Browser', memory: '324.0', memoryBar: 18, cpu: '1.2', delta: -33 },
  { pid: 4454, name: 'Google Chrome', type: 'Browser', memory: '282.1', memoryBar: 15, cpu: '1.0', delta: -30 },
  { pid: 16673, name: 'mediaanalysisd', type: 'Media', memory: '202.0', memoryBar: 11, cpu: '0.5', delta: 0 },
  { pid: 62846, name: 'Codex Helper (Renderer)', type: 'Development', memory: '166.9', memoryBar: 9, cpu: '0.7', delta: -83 },
  { pid: 32148, name: 'node', type: 'Application', memory: '151.5', memoryBar: 8, cpu: '41.9', delta: 80, highlighted: true },
].slice(0, 4))

const hierarchyNodes = computed(() => [
  { name: 'Google Chrome', kind: 'browser', age: '227h22m25s', pid: 4454, threads: 49, memory: 320 },
  { name: 'Pages', kind: 'productivity', age: '31h29m51s', pid: 47341, threads: 7, memory: 191 },
  { name: 'node', kind: 'application', age: '1s', pid: 37596, threads: 8, memory: 187 },
  { name: 'Codex', kind: 'development', age: '77h35m39s', pid: 62798, threads: 52, memory: 182 },
])

const storageItems = computed(() => [
  { name: 'Build artifacts', value: 76 + (tick.value % 8) },
  { name: 'Package caches', value: 64 + (tick.value % 12) },
  { name: 'Downloads', value: 48 + (tick.value % 10) },
])

const storageMapItems = computed(() => [
  { name: 'Users', size: '51 GB', path: '/Users', tone: 'warm wide' },
  { name: 'System', size: '10 GB', path: '/System', tone: 'warm' },
  { name: 'private', size: '2.2 GB', path: '/private', tone: 'amber' },
  { name: 'usr', size: '1.2 GB', path: '/usr', tone: 'cool' },
  { name: 'Library', size: '31 MB', path: '/Library', tone: 'cool' },
  { name: 'bin', size: '11 MB', path: '/bin', tone: 'cool' },
  { name: 'sbin', size: '8.7 MB', path: '/sbin', tone: 'cool' },
  { name: 'opt', size: '1.4 MB', path: '/opt', tone: 'cool' },
  { name: 'Applications', size: '411 KB', path: '/Applications', tone: 'cool' },
  { name: 'home', size: '25 B', path: '/home', tone: 'cool' },
])

const storageRows = computed(() => [
  {
    name: 'Users',
    path: '/Users',
    size: '51 GB',
    value: 78,
    note: 'User home directories. Personal files, profiles, application data, caches, and workspaces usually accumulate here.',
  },
  {
    name: 'prabath',
    path: '/Users/prabath',
    size: '51 GB',
    value: 98,
    nested: true,
    note: 'User-owned workspace. Review downloads, media, caches, documents, and application support data before deleting anything.',
  },
  {
    name: 'Shared',
    path: '/Users/Shared',
    size: '517 B',
    value: 2,
    nested: true,
    note: 'Shared user workspace. No meaningful pressure detected.',
  },
  {
    name: 'System',
    path: '/System',
    size: '10 GB',
    value: 16,
    note: 'macOS system files. Usually managed by the operating system and not a cleanup target.',
  },
  {
    name: 'Volumes',
    path: '/System/Volumes',
    size: '9.0 GB',
    value: 86,
    nested: true,
    note: 'Directory sampled by NexPerf storage intelligence. Size is estimated within the configured scan depth.',
  },
])

const terminalOutput = computed(() => [
  '13317 24071 348.5 11.5 1921424 /Applications/Visual Studio Code.app/Contents/Frameworks/Code Helper (Plugin).app/Contents/MacOS/Code Helper (Plugin)',
  '51246     1 110.9  1.0 172736 /usr/local/bin/node',
  ' 1203     1   8.4  0.5  84512 /System/Library/PrivateFrameworks/SkyLight.framework/Resources/WindowServer',
  ' 4454     1   6.1  1.9 323056 /Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '61689 62798   4.5  0.8 140208 /Applications/Codex.app/Contents/Frameworks/Codex Helper (Renderer).app/Contents/MacOS/Codex Helper (Renderer)',
  ' 4468  4454   4.1  0.6  97424 /Applications/Google Chrome.app/Contents/Frameworks/Google Chrome Framework.framework/Versions/148.0.7778.97/Helpers/Google Chrome Helper.app/Contents/MacOS/Google Chrome Helper',
  '62798     1   2.3  2.5 425600 /Applications/Codex.app/Contents/MacOS/Codex',
  ' 6917     1   0.5  0.1  23488 /Users/prabath/Documents/GitHub/NexPerf/bin/nexperf',
].join('\n'))

const attributionItems = computed(() => [
  { name: 'Google Chrome Helper (...)', value: 92, memory: 503 },
  { name: 'Google Chrome Helper (...)', value: 88, memory: 442 },
  { name: 'Google Chrome Helper (...)', value: 78 + (tick.value % 12), memory: 298 },
])

const apiTimings = computed(() => [
  { path: '/api/health', calls: 3, avg: '0ms', last: '0ms' },
  { path: '/api/health-score', calls: 10, avg: '1392ms', last: '423ms' },
  { path: '/api/history/cpu', calls: 10, avg: '101ms', last: '2ms' },
  { path: '/api/history/disk', calls: 10, avg: '45ms', last: '1ms' },
  { path: '/api/history/memory', calls: 10, avg: '132ms', last: '2ms' },
  { path: '/api/insights', calls: 10, avg: '1403ms', last: '424ms' },
  { path: '/api/nexperf', calls: 8, avg: '61ms', last: '39ms' },
  { path: '/api/processes/top', calls: 10, avg: '1071ms', last: '183ms' },
  { path: '/api/system', calls: 10, avg: '872ms', last: '267ms' },
])

const collectionSettings = [
  { label: 'Polling interval', value: '5', help: 'Backend sample cadence in seconds.' },
  { label: 'Retention hours', value: '24', help: 'Historical metric window kept locally.' },
  { label: 'Dashboard refresh', value: '3000', help: 'UI refresh interval in milliseconds.' },
  { label: 'Usage mode', value: 'Developer', help: 'More attention to build caches, package folders, terminals, containers, and IDE workloads.' },
]

const thresholdSettings = [
  { label: 'CPU warning', value: '75', help: 'Insight threshold for CPU pressure.' },
  { label: 'Memory warning', value: '78', help: 'Insight threshold for memory pressure.' },
  { label: 'Disk warning', value: '80', help: 'Insight threshold for storage pressure.' },
  { label: 'Storage rows', value: '100', help: 'Directory rows shown in Storage.' },
]

const actionableItems = computed(() => [
  {
    title: 'Inspect process contributors',
    count: 2,
    text: 'Use the process table categories and trend markers to identify whether this is expected workload activity.',
    command: 'ps -axo pid,ppid,%cpu,%mem,rss,comm | sort -k3 -nr | head -30',
    open: 'Open Processes',
  },
  {
    title: 'Inspect storage pressure',
    text: 'Clear old build artifacts, package caches, downloads, or move large files off the root volume.',
    command: 'du -sh /private/var/folders /private/tmp /private/var/tmp ~/Downloads ~/Library/Caches 2>/dev/null | sort -h',
    open: 'Open Storage',
  },
])

const insightItems = computed(() => [
  {
    category: 'PROCESSES',
    title: 'Application processes are prominent',
    text: '2 application processes account for 2.1% of physical memory and 148.0% sampled CPU.',
    recommendation: 'Use the process table categories and trend markers to identify whether this is expected workload activity.',
    score: 39,
    tone: 'blue',
  },
  {
    category: 'STORAGE',
    title: 'High disk usage',
    text: `Disk usage is ${storageScore.value.toFixed(1)}% on the root filesystem, which may impact builds, caches, logs, databases, and OS updates.`,
    recommendation: 'Clear old build artifacts, package caches, downloads, or move large files off the root volume.',
    score: 23,
    tone: 'pink',
  },
  {
    category: 'PROCESSES',
    title: 'Development processes are prominent',
    text: 'Developer helpers are active while browser renderers continue to hold memory.',
    recommendation: 'Review build tasks and local servers before starting memory-heavy work.',
    score: 12,
    tone: 'blue',
  },
])

onMounted(() => {
  timer = window.setInterval(() => {
    tick.value += 1
    clock.value = new Date(Date.now() + tick.value * 1000).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }, 1400)
})

onUnmounted(() => {
  window.clearInterval(timer)
})

const WidgetTitle = defineComponent({
  props: {
    title: { type: String, required: true },
    text: { type: String, required: true },
  },
  setup(props) {
    return () => h('div', { class: 'widget-title' }, [
      h('h4', props.title),
      h('p', props.text),
    ])
  },
})

const TelemetryRing = defineComponent({
  props: {
    value: { type: Number, required: true },
    label: { type: String, required: true },
    storage: { type: Boolean, default: false },
  },
  setup(props) {
    return () => h('div', { class: ['telemetry-ring', { storage: props.storage }] }, [
      h('b', Math.round(props.value)),
      h('small', props.label),
    ])
  },
})

const SignalRow = defineComponent({
  props: {
    name: { type: String, required: true },
    state: { type: String, required: true },
    value: { type: Number, required: true },
    tone: { type: String, required: true },
  },
  setup(props) {
    return () => h('div', { class: ['signal-row', props.tone] }, [
      h('div', [
        h('strong', props.name),
        h('span', props.state),
      ]),
      h('i', [h('b', { style: { width: `${Math.max(6, Math.min(96, props.value))}%` } })]),
      h('em', `${props.value.toFixed(1)}%`),
    ])
  },
})

const MetricWidget = defineComponent({
  props: {
    title: { type: String, required: true },
    value: { type: Number, required: true },
    chart: { type: Boolean, default: false },
    pink: { type: Boolean, default: false },
  },
  setup(props) {
    return () => h('article', { class: ['preview-widget', 'metric-widget', { pink: props.pink }] }, [
      h('h4', props.title),
      h('strong', [props.value.toFixed(1), h('span', '%')]),
      props.chart
        ? h('div', { class: 'mini-line-chart' }, [h('span')])
        : h('div', { class: 'pink-meter' }, [h('span', { style: { width: `${props.value}%` } })]),
    ])
  },
})

const SparkWidget = defineComponent({
  props: {
    title: { type: String, required: true },
    state: { type: String, required: true },
    value: { type: Number, required: true },
    smooth: { type: Boolean, default: false },
  },
  setup(props) {
    return () => h('article', { class: ['preview-widget', 'spark-widget', { smooth: props.smooth }] }, [
      h('h4', props.title),
      h('p', props.smooth ? 'Detects sustained memory pressure and leading context.' : 'Classifies CPU movement as stable, bursty, or sustained.'),
      h('span', props.state),
      h('strong', [props.value.toFixed(1), h('span', '%')]),
      h('div', { class: 'sparkline' }, [h('svg', { viewBox: '0 0 360 100', preserveAspectRatio: 'none' }, [
        h('path', { class: 'spark-area', d: props.smooth
          ? 'M0 58 C48 59 62 55 96 57 C130 60 150 60 190 58 C230 56 260 61 300 58 C330 55 342 58 360 56 L360 100 L0 100 Z'
          : 'M0 68 L12 84 L24 62 L36 94 L48 58 L60 88 L72 55 L84 76 L96 52 L108 70 L120 48 L132 62 L144 44 L156 80 L168 50 L180 66 L192 38 L204 58 L216 46 L228 76 L240 44 L252 52 L264 82 L276 46 L288 62 L300 40 L312 58 L324 45 L336 62 L348 50 L360 55 L360 100 L0 100 Z' }),
        h('path', { class: 'spark-path', d: props.smooth
          ? 'M0 58 C48 59 62 55 96 57 C130 60 150 60 190 58 C230 56 260 61 300 58 C330 55 342 58 360 56'
          : 'M0 68 L12 84 L24 62 L36 94 L48 58 L60 88 L72 55 L84 76 L96 52 L108 70 L120 48 L132 62 L144 44 L156 80 L168 50 L180 66 L192 38 L204 58 L216 46 L228 76 L240 44 L252 52 L264 82 L276 46 L288 62 L300 40 L312 58 L324 45 L336 62 L348 50 L360 55' }),
      ])]),
    ])
  },
})
</script>
