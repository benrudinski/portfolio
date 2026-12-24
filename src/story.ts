import { envelopesShape } from './shapes/admissionsScenes';
import { eyeShape, friendlyShape } from './shapes/eye';
import { equityChart, equityOverlay } from './shapes/equityChart';
import { calibrationChart, calibrationOverlay, pipelineDiagram, pipelineOverlay } from './shapes/marketCharts';
import { ladderOverlay, ladderRun } from './shapes/ladderScenes';
import { brainOverlay, brainRun, decodeOverlay, decodeRun, trajectoryOverlay, trajectoryRun } from './shapes/neuralScenes';
import { worldCupRun } from './shapes/worldcupScenes';
import { accuracyBars, chartsOverlay, embeddingSpace, featureSpace } from './shapes/genres';

// How each project is explained on the page: a status line, a pitch, a plain
// paragraph, numbered "how it works" points, and the particle figures shown beside
// it (each with an honest caption). Keep it short and in your own voice.
//
// Anything starting with "[" is a placeholder and is not shown.

export interface FigureStep {
  /**
   * 'shape' = the project's particle shape; 'image' = a screenshot rebuilt in particles;
   * 'custom' = `make` builds the particles (with their own colours).
   */
  kind: 'shape' | 'image' | 'custom';
  src?: string;
  /** Width in design units for 'image' (default 14). */
  width?: number;
  make?: (n: number) => { positions: Float32Array; colors?: Float32Array };
  /** An animated scene: frames played in order with a hold after each; `run` changes every loop. */
  sequence?: (n: number, run: number) => { frames: { positions: Float32Array; colors: Float32Array }[]; holds: number[] };
  /** Sharp HTML text laid over this scene (positioned in design coordinates). */
  overlay?: string;
  /** Keep the particle order from `make` (so particle i means the same thing in consecutive scenes). */
  keepOrder?: boolean;
  caption: string;
}

export interface Story {
  /** the programming language, shown as the project's only tag */
  meta: string;
  /** shown on the résumé */
  year?: string;
  pitch: string;
  body: string;
  points: { h: string; p: string }[];
  figures: FigureStep[];
  /** A live copy of the app, playable on the page. */
  embed?: { src: string; label: string; url: string };
}

export const STORIES: Record<string, Story> = {
  admissions: {
    meta: 'python',
    year: '2024–25',
    pitch: '22,000+ accounts, 100,000+ simulated applications.',
    body: 'Enter your stats and a list of schools, and it simulates the admissions cycle across 40 colleges. Written in Python.',
    points: [],
    figures: [
      {
        kind: 'custom',
        make: (n) => envelopesShape(n),
        caption: '',
      },
    ],
  },
  worldcup: {
    meta: 'javascript',
    year: '2026',
    pitch: 'Every World Cup from 2026 to 2058, played out match by match.',
    body: 'It runs the whole tournament: qualifying in every confederation, the draw, twelve groups, the knockout bracket and the golden boot race. Each match is simulated from the squads, with goals, cards, injuries and shootouts, and you can watch any of them replayed on a 2D pitch.',
    points: [
      { h: 'the match engine', p: 'Attack, midfield and defence ratings turn into expected goals for each side, and the score is drawn from a correlated Poisson so draws come up about as often as they do in real football.' },
      { h: 'what changes a result', p: 'Home advantage (smaller at a neutral World Cup), form over the last five games, each side’s playstyle, fatigue, injuries and suspensions all move the expected goals.' },
      { h: 'other formats', p: 'Switch between the real 48-team format, a 64-team version and a 256-team super cup, or play any edition through 2058 with its own hosts.' },
    ],
    figures: [{ kind: 'custom', sequence: (n, run) => worldCupRun(n, run), keepOrder: true, caption: '' }],
    embed: { src: '/projects/worldcup/index.html', label: 'world cup 2026', url: '/projects/worldcup' },
  },
  routebuddy: {
    meta: 'javascript',
    pitch: 'A walking-route planner for exploring a city on foot.',
    body: 'Draw a route and it snaps to footpaths, then breaks the walk into segments with pace, elevation and an arrival time. Add checkpoints with safety ratings, viewpoints that pull a Wikipedia summary, and neighborhoods you draw yourself. Start a walk to share your live location, or play the route back in tour mode, which reads each stop aloud.',
    points: [],
    figures: [{ kind: 'shape', caption: '' }],
    embed: { src: '/projects/routebuddy/index.html', label: 'routebuddy', url: '/projects/routebuddy' },
  },
  datascience: {
    meta: 'python',
    year: '2026',
    pitch: 'Hand-built audio features vs. a CNN on spectrograms.',
    body: 'On 1,000 GTZAN clips across 10 genres, logistic regression and a random forest on 57 audio features reached 66.4% and 70.0% test accuracy. A ResNet18 fine-tuned on mel-spectrograms reached 78.1%, with the biggest gains on jazz (+25%), country, metal and blues. I built the data pipeline and the CNN.',
    points: [
      { h: 'split by song', p: 'Train, validation and test were split 70/15/15 by track, so no song’s clips appear in more than one set.' },
      { h: 'more data from the same songs', p: 'Each 30-second track was cut into ten 3-second mel-spectrograms with librosa: 998 images became 9,981.' },
      { h: 'transfer learning', p: 'ImageNet ResNet18 with the first three blocks frozen and layer 4 fine-tuned, plus augmentation and early stopping (best at epoch 28).' },
      { h: 'what the CNN learned', p: 'UMAP of its 512-d embeddings: silhouette score 0.277, vs −0.108 for the 57 hand-built features.' },
    ],
    figures: [
      { kind: 'custom', make: (n) => featureSpace(n), keepOrder: true, caption: '57 hand-built features: genres overlap' },
      { kind: 'custom', make: (n) => embeddingSpace(n), keepOrder: true, caption: 'CNN embeddings: each genre pulls into its own cluster' },
      { kind: 'custom', make: (n) => accuracyBars(n), overlay: chartsOverlay(), caption: '' },
    ],
  },
  elburr: {
    meta: 'javascript',
    pitch: 'A horror game inside a fake operating system.',
    body: 'You log in to Synapse Corp’s intranet as an operator of ELBURR, an experimental AI. Through a terminal, a chat relay and the company wiki, you run routine tests while ELBURR starts learning your name, rewriting its own containment config and reaching for the network.',
    points: [],
    // starts as a friendly assistant, turns as you read
    figures: [
      { kind: 'custom', make: (n) => friendlyShape(n), caption: '' },
      { kind: 'custom', make: (n) => eyeShape(n), caption: '' },
    ],
    embed: { src: '/projects/elburr/index.html', label: 'synapse os', url: '/projects/elburr' },
  },
  market: {
    meta: 'python',
    year: '2026',
    pitch: 'A bot that trades Kalshi’s hourly bitcoin markets.',
    body: 'Every hour Kalshi lists about 180 contracts on where bitcoin will close, one per strike. The bot prices all of them from a volatility model, blends that with the market’s own prices using weights it learns from settled hours, and bets the whole ladder at once with fractional Kelly under hard risk limits. It only bets once its odds have beaten the market’s on hours it hasn’t seen.',
    points: [
      { h: 'the model', p: 'Volatility from Coinbase minute data, robust to the jumps that wreck squared-return estimates. Probabilities come from a fat-tailed distribution whose shape is fit to how past contracts actually settled, adjusted for the 60-second average Kalshi settles on.' },
      { h: 'trusting the market', p: 'The model only gets weight it earns. It starts at 25% against the market’s 75% and is refit only on hours that have already settled, counting each hour once.' },
      { h: 'the backtest', p: 'It replays real settled markets minute by minute, with fees and a minute of latency. The first version lost 18% over ten days in December: the blend had learned a bias that amounted to betting the early-month downtrend would continue.' },
      { h: 'the fix, tested once', p: 'I removed the bias, fit the tails to how contracts actually settled, and capped each hour at 2% of the bankroll. On two weeks of November data it had never seen, it made 20 small trades and finished up 0.95%. Its odds were no better than the market’s, so the honest takeaway is that it stopped losing, not that it found an edge.' },
      { h: 'cheaper fills, and a gate', p: 'Next I tried resting bids inside the spread instead of paying the 7% taker fee. On the same real data that lost about 19%, because a bid only filled when the price was moving through it. What stayed is a gate: the bot now bets only once its odds have beaten the market’s on hours it wasn’t fit on, at 90% confidence. On real data the gate never opened, so the bot prices, learns and waits.' },
    ],
    figures: [
      { kind: 'custom', make: (n) => pipelineDiagram(n), overlay: pipelineOverlay(), caption: '' },
      { kind: 'custom', sequence: (n, run) => ladderRun(n, run), overlay: ladderOverlay(), keepOrder: true, caption: '' },
      { kind: 'custom', make: (n) => calibrationChart(n), overlay: calibrationOverlay(), caption: '' },
      { kind: 'custom', make: (n) => equityChart(n), overlay: equityOverlay(), caption: '' },
    ],
  },
  neural: {
    meta: 'python',
    year: '2026',
    pitch: 'Reading a mouse’s choice from its neurons before it moves.',
    body: 'In the Steinmetz et al. (2019) experiment, mice saw two contrast patches and turned a wheel toward the brighter one, while Neuropixels probes recorded about 30,000 neurons across 42 brain regions. The plan is to predict each choice from the spikes alone, then work out when it first becomes readable and which areas carry it. Nothing is built yet, so there are no results here.',
    points: [
      { h: 'the data', p: 'Load the 39 public sessions, line every trial up on stimulus onset, and count each neuron’s spikes in 50 ms bins. Each trial becomes a neurons × time matrix with a label: left, right or no turn.' },
      { h: 'baselines', p: 'Logistic regression on spike counts from before the movement, cross-validated by trial. Shuffled labels set the chance level, so any accuracy above it means something.' },
      { h: 'when and where', p: 'Slide the decoder along the trial to find when the choice becomes readable, then decode from one brain area at a time and drop neurons to see how accuracy grows with population size.' },
      { h: 'nonlinear, tested honestly', p: 'A small recurrent network that reads the whole time course, compared with the baselines on recording sessions it never saw during training. It has to beat logistic regression there to count.' },
    ],
    figures: [
      { kind: 'custom', sequence: (n) => brainRun(n), overlay: brainOverlay(), keepOrder: true, caption: '' },
      { kind: 'custom', sequence: (n, run) => decodeRun(n, run), overlay: decodeOverlay(), keepOrder: true, caption: '' },
      { kind: 'custom', sequence: (n, run) => trajectoryRun(n, run), overlay: trajectoryOverlay(), keepOrder: true, caption: '' },
    ],
  },
};

export const real = (s: string | undefined) => !!s && !s.trim().startsWith('[');

/** A full start-to-finish walkthrough of one project, shown with real screenshots. */
export interface Walkthrough {
  title: string;
  intro: string[];
  outro: string;
  /** imgs: screenshots or clips (.mp4/.webm); several become tabs. labels: tab names (default: from the file name). */
  steps: {
    title: string;
    body: string;
    date: string;
    imgs: string[];
    labels?: string[];
    /** Zoom the first screen in on one column (x = its centre, 0–1) and scroll down it. */
    focus?: { zoom: number; x: number };
  }[];
}

const F = '/projects/admissions/flow/';
const R = '/projects/admissions/run/'; // one full run, applicant "Jamie Santana"

export const WALKTHROUGHS: Record<string, Walkthrough> = {
  admissions: {
    title: 'one cycle, start to finish',
    intro: ['One full run of the simulator, from building an applicant to opening the decision letters.'],
    outro: '',
    steps: [
      {
        title: 'pick how deep to go',
        body: 'Quick Sim gives an instant coin-flip result. Advanced Sim uses your actual stats.',
        date: 'before you apply',
        imgs: [`${F}01-dashboard.webp`, `${F}02-quick-sim.webp`],
        labels: ['dashboard', 'quick sim'],
      },
      {
        title: 'build the applicant',
        body: 'GPA, test scores, and 0–10 ratings for activities, essays, recommendations and course rigor, plus state, legacy and background. Or generate a random applicant.',
        date: 'september',
        imgs: [`${F}03-profile.webp`],
        labels: ['advanced sim'],
        focus: { zoom: 2.6, x: 0.461 }, // the form card spans 686–1130 px of the 1971 px screenshot
      },
      {
        title: 'choose your schools',
        body: 'Early decision, early action and regular decision, from 40 colleges.',
        date: 'october – november',
        imgs: [`${R}early-decision.webp`, `${R}early-action.webp`, `${R}regular-decision.webp`],
        labels: ['early decision', 'early action', 'regular decision'],
      },
      {
        title: 'review the application',
        body: 'Every rating graded, plus a demographic score and the full school list.',
        date: 'november',
        imgs: [`${R}summary.webp`],
        labels: ['application summary'],
      },
      {
        title: 'see your chances',
        body: 'An interview score and a chance of acceptance for each school, from safety to big reach.',
        date: 'december',
        imgs: [`${R}chances.webp`],
        labels: ['chances overview'],
      },
      {
        title: 'wait for decisions',
        body: 'The clock jumps from one release date to the next as decisions come in.',
        date: 'december – march',
        imgs: [`${R}waiting.webp`],
        labels: ['simulation'],
      },
      {
        title: 'check the portal',
        body: 'On release day you leave the simulator for a replica of that school’s applicant portal.',
        date: 'release day',
        imgs: [`${R}portal-princeton.webp`, `${R}portal-uchicago.webp`, `${R}portal-columbia.webp`, `${R}portal-harvard.png`],
        labels: ['princeton', 'uchicago', 'columbia', 'harvard'],
      },
      {
        title: 'open the letter',
        body: 'Each school’s decision letter: admitted, waitlisted or denied.',
        date: 'december 12 – march 28',
        imgs: [`${R}letter-princeton.webp`, `${R}letter-harvard.png`, `${R}letter-columbia.webp`],
        labels: ['princeton · admitted', 'harvard · waitlisted', 'columbia · denied'],
      },
      {
        title: 'decide',
        body: 'Pick a school from your acceptances.',
        date: 'may 1',
        imgs: [`${R}finalize.webp`, `${R}celebrate.webp`],
        labels: ['finalize your choice', 'celebrate'],
      },
      {
        title: 'run it again',
        body: 'Statistics track every acceptance, rejection, deferral and waitlist across runs.',
        date: 'next cycle',
        imgs: [`${R}stats.webp`, `${R}stats-lists.webp`],
        labels: ['your statistics', 'top lists'],
      },
    ],
  },
};
