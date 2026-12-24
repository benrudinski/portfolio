// ─────────────────────────────────────────────────────────────────────────────
// Everything on the map comes from this file. Text in [brackets] is placeholder
// copy to replace; code snippets and chart numbers are illustrative until we
// swap in the real ones from each repo.
// ─────────────────────────────────────────────────────────────────────────────
import { admissionsShape } from './shapes/admissions';
import { bracketShape } from './shapes/bracket';
import { heatmapShape } from './shapes/heatmap';
import { marketShape } from './shapes/market';
import { rasterShape } from './shapes/raster';
import { routeShape } from './shapes/route';

export interface Link {
  label: string;
  href: string;
}

export const PROFILE = {
  name: 'ben rudinski',
  initials: 'BR',
  intro: 'computer science & data science at uchicago · director of technology at youphoria',
  color: '#f6e7d7',
  bio: [
    'I study computer science and data science at UChicago, with a minor in computational neuroscience.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/benrudinski' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/benjamin-rudinski-0aa4a1275' },
    { label: 'Email', href: 'mailto:benrudinski@uchicago.edu' },
  ] as Link[],
  email: 'benrudinski@uchicago.edu',
  resume: {
    pdf: '/resume.pdf' as string | null,
    education: [
      { title: 'University of Chicago', role: 'B.S. Computer Science & Data Science, GPA 3.97', when: 'now', detail: 'B.S. Computer Science and Data Science, minor in Computational Neuroscience. GPA 3.97.' },
      { title: 'Stuyvesant High School', role: 'National Merit Commended Scholar', when: '2025', detail: 'National Merit Commended Scholar, 2025.' },
    ],
    experience: [
      { title: 'Youphoria', role: 'Director of Technology', when: '2026–', detail: '' },
      {
        title: 'QED Investors',
        role: 'Summer Financial Analyst',
        when: '2026',
        detail: 'Reconciled $3.3B in fund valuations across 14 funds. Wrote a Python tool to match 220+ portfolio companies across systems, which caught 180+ data errors.',
      },
      {
        title: 'Mount Sinai, Windreich Dept. of AI',
        role: 'Data Scientist Intern',
        when: '2026',
        detail: 'Built clinical apps for Meta AI glasses and Apple Vision Pro in SwiftUI, including live camera features.',
      },
      {
        title: 'Mount Sinai, Windreich Dept. of AI',
        role: 'Software Developer Intern',
        when: '2024',
        detail: 'Built a retina-scanning app for Android and iOS in Kotlin, and organized 10,000+ retina images for an ML model.',
      },
    ],
    activities: 'Maroon Capital, Derivatives of Data Science, IDA, AI @ UChicago',
    skills: 'Python, Swift, Kotlin, Java, SQL, HTML/CSS, Racket, NetLogo',
    interests: 'Soccer analytics, prediction markets, making hip-hop beats, 26-mile walks, astrophysics',
  },
};

export interface Project {
  id: string;
  title: string;
  tagline: string;
  status: 'shipped' | 'in progress';
  color: string;
  tags: string[];
  description: string[];
  links: Link[];
  /** Shown in the details view; projects with images show those instead of code. */
  code?: { file: string; source: string };
  images?: { src: string; caption: string }[];
  chart: { title: string; kind: 'bars' | 'line'; labels?: string[]; values: number[] };
  shape: (n: number) => Float32Array;
  /** World position (filled in below). */
  pos: [number, number];
  /** Filled from FACTS below. */
  year: string;
  role: string;
  highlights: string[];
}

const FACTS: Record<string, Pick<Project, 'year' | 'role' | 'highlights'>> = {
  admissions: {
    year: '2024 – 2025',
    role: 'Developer',
    highlights: ['22,000+ accounts', '100,000+ simulated applications', 'Live at collegeadmissionssimulator.com'],
  },
  worldcup: {
    year: '[2025]',
    role: 'Solo project',
    highlights: ['Thousands of simulated tournaments per run', 'Per-team odds for every knockout round', '[Rating model / data source]'],
  },
  routebuddy: {
    year: '[2025]',
    role: '[Solo / team of N]',
    highlights: ['[Key feature]', '[Key feature]', '[Tech or scale detail]'],
  },
  datascience: {
    year: '[2025]',
    role: '[Course / independent]',
    highlights: ['[Dataset size]', '[Method]', '[Headline result]'],
  },
  market: {
    year: '2026',
    role: 'Solo',
    highlights: ['Prices Kalshi’s hourly bitcoin ladder from a fat-tailed volatility model', 'Learns how far to trust the model vs. the market from settled hours', 'Joint Kelly sizing, risk limits, minute-level backtester on real markets', 'Won’t bet until it beats the market on hours it hasn’t seen'],
  },
  neural: {
    year: '2026',
    role: 'Planned',
    highlights: ['Public Neuropixels data: ~30,000 neurons across 42 brain regions in mice', 'Decode the upcoming choice from spikes, and find when and where it appears', 'Linear vs. recurrent decoders, tested on held-out sessions'],
  },
};

const projects: Omit<Project, 'pos' | 'year' | 'role' | 'highlights'>[] = [
  {
    id: 'admissions',
    title: 'College Admissions Simulator',
    tagline: 'Simulates college admissions decisions. 22,000+ accounts.',
    status: 'shipped',
    color: '#a8d4ff',
    tags: ['Python'],
    description: [
      'A web app that simulates getting into college. Quick Sim gives you an instant result. Advanced Sim takes your GPA, test scores, activities, essays, recommendations, course rigor and background, and simulates decisions at 40 colleges.',
      'A statistics page keeps track of every acceptance, rejection, deferral and waitlist you get, school by school.',
      '22,000+ accounts and 100,000+ simulated applications so far. Written in Python.',
    ],
    links: [{ label: 'collegeadmissionssimulator.com', href: 'https://collegeadmissionssimulator.com' }],
    images: [
      { src: '/projects/admissions/dashboard.jpg', caption: 'Dashboard' },
      { src: '/projects/admissions/advanced-sim.jpg', caption: 'Advanced Sim' },
      { src: '/projects/admissions/statistics.jpg', caption: 'Statistics' },
    ],
    chart: { title: 'P(admit) by school tier', kind: 'bars', labels: ['Reach', 'Target', 'Likely', 'Safety'], values: [0.12, 0.41, 0.72, 0.93] },
    shape: admissionsShape,
  },
  {
    id: 'worldcup',
    title: 'WorldCupSim',
    tagline: 'Every World Cup from 2026 to 2058, played out match by match.',
    status: 'shipped',
    color: '#b4f0c8',
    tags: ['JavaScript'],
    description: [
      'Simulates the whole tournament, from qualifying to the final, with goals, cards, injuries and shootouts.',
    ],
    links: [{ label: 'Play', href: '/projects/worldcup/index.html' }, { label: 'Code', href: 'https://github.com/benrudinski/worldcupsim' }],
    code: {
      file: 'simulate.py',
      source: `def simulate_tournament(bracket, ratings, n=10_000):
    wins = Counter()
    for _ in range(n):
        teams = list(bracket)
        while len(teams) > 1:
            teams = [play(a, b, ratings) for a, b in pairs(teams)]
        wins[teams[0]] += 1
    return {team: w / n for team, w in wins.items()}`,
    },
    chart: { title: 'Title odds (illustrative)', kind: 'bars', labels: ['A', 'B', 'C', 'D', 'E', 'F'], values: [0.18, 0.15, 0.12, 0.09, 0.07, 0.05] },
    shape: bracketShape,
  },
  {
    id: 'routebuddy',
    title: 'RouteBuddy',
    tagline: 'A walking-route planner for exploring a city on foot.',
    status: 'shipped',
    color: '#ffcfa0',
    tags: ['JavaScript'],
    description: ['A walking-route planner built on OpenStreetMap.'],
    links: [{ label: 'Open the app', href: '/projects/routebuddy/index.html' }, { label: 'Code', href: 'https://github.com/benrudinski/routebuddy' }],
    code: {
      file: 'route.ts',
      source: `function shortestPath(graph: Graph, from: Node, to: Node) {
  const dist = new Map([[from, 0]]);
  const queue = new MinHeap<Node>((n) => dist.get(n)!);
  queue.push(from);
  while (queue.size) {
    const node = queue.pop()!;
    if (node === to) break;
    for (const { to: next, cost } of graph.edges(node)) {
      const d = dist.get(node)! + cost;
      if (d < (dist.get(next) ?? Infinity)) { dist.set(next, d); queue.push(next); }
    }
  }
  return dist.get(to);
}`,
    },
    chart: { title: 'Trip time by mode (illustrative)', kind: 'bars', labels: ['Walk', 'Bike', 'Transit', 'Drive'], values: [42, 18, 24, 15] },
    shape: routeShape,
  },
  {
    id: 'datascience',
    title: 'Music Genre Classifier',
    tagline: 'Hand-built audio features vs. a CNN on spectrograms.',
    status: 'shipped',
    color: '#ffb3c6',
    tags: ['Python'],
    description: ['Music genre classification on GTZAN: 57 hand-engineered audio features against a ResNet18 on mel-spectrograms.'],
    links: [{ label: 'Notebook', href: '' }],
    code: {
      file: 'analysis.py',
      source: `df = pd.read_csv("data.csv").dropna()
corr = df.select_dtypes("number").corr()

X, y = df[features], df[target]
model = GradientBoostingRegressor().fit(X_train, y_train)
print(f"R² = {model.score(X_test, y_test):.3f}")`,
    },
    chart: { title: 'Feature importance (illustrative)', kind: 'bars', labels: ['f1', 'f2', 'f3', 'f4', 'f5'], values: [0.34, 0.22, 0.17, 0.12, 0.08] },
    shape: heatmapShape,
  },
  {
    id: 'elburr',
    title: 'ELBURR',
    tagline: 'A horror game inside a fake operating system.',
    status: 'shipped',
    color: '#ff8f8f',
    tags: ['JavaScript'],
    description: ['A horror game that runs inside a fake operating system.'],
    links: [{ label: 'Play', href: '/projects/elburr/index.html' }, { label: 'Code', href: 'https://github.com/benrudinski/elburr' }],
    chart: { title: '', kind: 'bars', values: [1] },
    shape: () => new Float32Array(0),
  },
  {
    id: 'market',
    title: 'Prediction Market Bot',
    tagline: 'A bot that trades Kalshi’s hourly bitcoin markets.',
    status: 'shipped',
    color: '#ffe08a',
    tags: ['Python'],
    description: [
      'Prices every strike in Kalshi’s hourly bitcoin ladder from a fat-tailed volatility model, blends it with the market using weights learned from settled hours, and sizes the whole ladder at once with fractional Kelly.',
      'Comes with a minute-by-minute backtester on real settled markets, a paper trader, and hard risk limits.',
      'An edge gate keeps it out of the market until its odds have beaten the market’s on hours it wasn’t fit on. On real data the gate never opened, which is the honest answer for this market.',
    ],
    links: [{ label: 'Code', href: 'https://github.com/benrudinski/predmarket-bot' }],
    code: {
      file: 'kelly.py',
      source: `# every strike settles on the same number, so size them together:
# maximize expected log wealth over the states the price can land in
q = np.diff(-np.r_[1.0, p_above, 0.0])          # P(settle between strikes)
R = payoff_per_state / cost[:, None] - 1.0        # return per $ staked
y = minimize(lambda y: -q @ np.log1p(R.T @ y), y0,
             bounds=[(0, cap)] * len(legs),
             constraints=[{"type": "ineq", "fun": lambda y: budget - y.sum()}],
             method="SLSQP").x * kelly_frac`,
    },
    chart: { title: 'Equity curve (placeholder)', kind: 'line', values: [100, 101, 99, 103, 104, 102, 107, 109, 108, 112, 115, 114, 118] },
    shape: marketShape,
  },
  {
    id: 'neural',
    title: 'Neural Decoding',
    tagline: 'Reading a mouse’s choice from its neurons before it moves. Planned.',
    status: 'in progress',
    color: '#d6bcff',
    tags: ['Python'],
    description: [
      'Uses the public Steinmetz et al. (2019) Neuropixels recordings to decode which way a mouse will turn a wheel from the spiking of its neurons, and to map when and in which brain areas that choice becomes readable.',
      'Planned: logistic and ridge baselines first, then a small recurrent network, all tested on recording sessions held out from training.',
    ],
    links: [],
    code: {
      file: 'decoder.py',
      source: `# bin spikes → (time, neurons) matrix, then linear decode
X = bin_spikes(spike_times, bin_size=0.05)       # (T, N)
X = np.hstack([np.roll(X, lag, 0) for lag in range(LAGS)])
decoder = RidgeCV(alphas=np.logspace(-2, 3, 12)).fit(X_tr, y_tr)
r2 = decoder.score(X_te, y_te)`,
    },
    chart: { title: '', kind: 'line', values: [] },
    shape: rasterShape,
  },
];

// Projects sit on an ellipse around the name.
const RX = 34;
const RY = 20;
export const PROJECTS: Project[] = projects.map((p, i) => {
  const a = Math.PI / 2 + Math.PI / 6 - (i * Math.PI * 2) / projects.length;
  return { ...p, ...FACTS[p.id], pos: [Math.round(Math.cos(a) * RX * 10) / 10, Math.round(Math.sin(a) * RY * 10) / 10] };
});


/** Scale of a project's shape (design space is 16 × 9). */
export const PROJECT_SCALE = 0.85;
/** Scale of the name (design space is 16 × 4). */
export const NAME_SCALE = 1.6;

export const PARTICLE_COUNT = matchMedia('(pointer: coarse)').matches ? 20000 : 42000;
