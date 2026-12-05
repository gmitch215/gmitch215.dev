import live from '~/data/live.json';

export interface Era {
	year: number;
	commits: number;
	era: string;
	headline: string;
	flagship?: { name: string; stars?: number };
	annualized?: number;
}

export const ERAS: Era[] = [
	{ year: 2019, commits: 86, era: 'Origin', headline: 'First real code, age 11' },
	{ year: 2020, commits: 38, era: 'Off-GitHub', headline: 'The Replit Discord-bot era' },
	{ year: 2021, commits: 363, era: 'Beginnings', headline: 'The Minecraft awakening' },
	{
		year: 2022,
		commits: 1849,
		era: 'Craftsman',
		headline: 'Gradle, NMS abstraction, the Big 4',
		flagship: { name: 'MobChip', stars: 88 }
	},
	{
		year: 2023,
		commits: 1869,
		era: 'Toolmaker',
		headline: 'Tools that build tools, and the rebrand',
		flagship: { name: 'InceptusNMS', stars: 5 }
	},
	{
		year: 2024,
		commits: 2127,
		era: 'Breadth',
		headline: 'Ten languages, one benchmark',
		flagship: { name: 'benchmarks', stars: 6 }
	},
	{
		year: 2025,
		commits: 2184,
		era: 'Architect',
		headline: 'Copilot Chat arrives; the rate does not move',
		flagship: { name: 'cmdfx', stars: 17 }
	},
	{
		year: 2026,
		commits: 9217,
		era: 'Impact',
		headline: 'Runtimes for Workers, and what hosting costs',
		annualized: 9900,
		flagship: { name: 'phasm', stars: 1 }
	}
];

// commits in repos that were never cloned locally, so they cannot be split by year
export const ORG_COMMITS = 714;

export const LOCAL_COMMITS = ERAS.reduce((sum, e) => sum + e.commits, 0);
// the report's headline is 18,457 while its yearly table sums to 18,447; the ten extra are undated
export const UNDATED_COMMITS = 10;
export const TOTAL_COMMITS = LOCAL_COMMITS + ORG_COMMITS + UNDATED_COMMITS;

// 2026 is a partial year; every figure above was recounted by script on this date
export const CENSUS_DATE = 'December 5, 2026';
export const CENSUS_THRU = 'Dec 5';
export const REPOS_COUNTED = 123;

// github's own contribution count, refreshed from the API at build time and again in the browser
export const CONTRIBUTIONS = live.github.total;
export const CONTRIBUTIONS_BY_YEAR = live.github.years as Record<string, number>;

// participation in other people's projects; GitHub API reads on the census date
export const ECOSYSTEM = {
	upstreamPRs: 29,
	upstreamOrgs: 19,
	upstreamIssues: 91,
	upstreamProjects: 45,
	firstUpstreamAge: 12,
	inboundIssues: 95,
	strangerIssues: 69,
	inboundPRs: 22,
	inboundPRsMerged: 19
};

export interface Upstream {
	repo: string;
	url: string;
	what: string;
	year: string;
}

// merged patches into repositories he does not own
export const UPSTREAM: Upstream[] = [
	{
		repo: 'raysan5/raylib',
		url: 'https://github.com/raysan5/raylib/pull/5397',
		what: 'Fixed SHA-1 computation for messages longer than 31 bytes',
		year: '2025'
	},
	{
		repo: 'actions/setup-java',
		url: 'https://github.com/actions/setup-java/pull/637',
		what: 'Added support for the JetBrains Runtime',
		year: '2024'
	},
	{
		repo: 'doxygen/doxygen',
		url: 'https://github.com/doxygen/doxygen/pull/11468',
		what: 'Added Linux ARM to CI',
		year: '2025'
	},
	{
		repo: 'SchemaStore/schemastore',
		url: 'https://github.com/SchemaStore/schemastore/pull/2982',
		what: 'Added the paper-plugin.yml schema',
		year: '2023'
	},
	{
		repo: 'speechanddebate/tabroom',
		url: 'https://github.com/speechanddebate/tabroom/pull/54',
		what: 'Linked tournament names to their information page',
		year: '2025'
	},
	{
		repo: 'mfnalex/Spigot-UpdateChecker',
		url: 'https://github.com/mfnalex/Spigot-UpdateChecker/pull/31',
		what: 'Added HangarMC support',
		year: '2023'
	},
	{
		repo: 'js-org/js.org',
		url: 'https://github.com/js-org/js.org/pull/6360',
		what: 'Two domain registrations',
		year: '2021'
	}
];

// the pre-AI sample; boundary is the first stored editor chat session, not the first AI commit trailer
export const PRE_AI = {
	minecraftCommits: 4345,
	minecraftRepos: 18,
	throughEnd2024: 6332,
	beforeFirstChatSession: 6850,
	beforeAgentic: 9683,
	firstChatPrompt: 'April 3, 2025',
	firstClaudeMd: 'May 22, 2026',
	spigotJoined: 'March 2021',
	lastMinecraftCommit: 'August 2024'
};

export interface Language {
	name: string;
	icon: string;
	pct?: number;
	recent?: number;
	hours?: number;
	note?: string;
}

const LANGUAGE_NOTES: Language[] = [
	{ name: 'Java', icon: 'logos:java' },
	{ name: 'Kotlin', icon: 'logos:kotlin-icon', recent: 6.0 },
	{ name: 'TypeScript', icon: 'logos:typescript-icon', recent: 33.1 },
	{ name: 'Vue', icon: 'logos:vue', recent: 16.7 },
	{ name: 'PHP', icon: 'logos:php', recent: 7.9 },
	{ name: 'C', icon: 'logos:c' },
	{ name: 'C++', icon: 'logos:c-plusplus', note: 'PendulumFX, Terminal Miner' },
	{ name: 'JavaScript', icon: 'logos:javascript', note: 'the first language' },
	{ name: 'Python', icon: 'logos:python', note: 'doc2lora, LevelZ bindings' }
];

// pct and hours come from wakatime at build time; recent is report-only because last_year needs auth
export const LANGUAGES: Language[] = LANGUAGE_NOTES.map((l) => {
	const waka = live.wakatime.languages.find((w) => w.name === l.name);
	return waka ? { ...l, pct: waka.pct, hours: waka.hours } : l;
});

export const WAKATIME = {
	since: 'February 2022',
	totalHours: live.wakatime.totalHours,
	dailyAverage: live.wakatime.dailyAverage,
	recentHours: 1525,
	recentDailyAverage: '4 hrs 31 mins'
};

export interface Stat {
	key?: 'contributions' | 'stars';
	value: number;
	suffix?: string;
	prefix?: string;
	label: string;
	footnote?: string;
}

export const STATS: Stat[] = [
	{
		key: 'contributions',
		value: CONTRIBUTIONS,
		label: 'GitHub Contributions Since 2019',
		footnote: "GitHub's count, and it flatters me. Plenty of those are dependency bumps."
	},
	{
		key: 'stars',
		value: 88,
		suffix: '★',
		label: 'Stars on My Top Library',
		footnote: 'MobChip, which another maintainer took over when I walked away'
	},
	{ value: 10, suffix: '+', label: 'Languages Shipped in Production' },
	{
		value: 6,
		label: 'Package Registries Published To',
		footnote: 'Maven Central, Gradle Portal, npm, PyPI, Homebrew, Packagist'
	},
	{
		value: WAKATIME.totalHours,
		suffix: '+ hrs',
		label: 'Measured Editor Time',
		footnote: `WakaTime has counted since ${WAKATIME.since}. I didn't make that number up.`
	},
	{
		value: ECOSYSTEM.upstreamPRs,
		label: "Pull Requests Into Other People's Projects",
		footnote: `${ECOSYSTEM.upstreamOrgs} organizations, the first at age ${ECOSYSTEM.firstUpstreamAge}`
	}
];

export const REGISTRIES = [
	'Maven Central',
	'Gradle Plugin Portal',
	'npm',
	'PyPI',
	'Homebrew',
	'Packagist'
];
