import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT_FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'live.json');
const USER = 'gmitch215';
const ICONS = {
	Java: 'logos:java',
	Kotlin: 'logos:kotlin-icon',
	TypeScript: 'logos:typescript-icon',
	Vue: 'logos:vue',
	PHP: 'logos:php',
	C: 'logos:c'
};
const SHOWN = Object.keys(ICONS);

function load() {
	if (!existsSync(OUT_FILE)) return {};
	try {
		return JSON.parse(readFileSync(OUT_FILE, 'utf8'));
	} catch {
		return {};
	}
}

async function getJson(url) {
	const res = await fetch(url, { headers: { 'User-Agent': 'gmitch215.dev' } });
	if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
	return res.json();
}

async function contributions() {
	const { total } = await getJson(`https://github-contributions-api.jogruber.de/v4/${USER}`);
	const years = Object.fromEntries(Object.entries(total).map(([y, n]) => [y, Number(n)]));
	const sum = Object.values(years).reduce((a, b) => a + b, 0);
	if (!sum) throw new Error('empty contribution totals');
	return { years, total: sum };
}

async function wakatime() {
	const { data } = await getJson(`https://wakatime.com/api/v1/users/${USER}/stats/all_time`);
	if (!data?.total_seconds || !Array.isArray(data.languages))
		throw new Error('bad wakatime payload');
	const languages = data.languages
		.filter((l) => SHOWN.includes(l.name))
		.map((l) => ({
			name: l.name,
			icon: ICONS[l.name],
			pct: l.percent,
			hours: Math.round(l.total_seconds / 3600)
		}));
	return {
		totalHours: Math.round(data.total_seconds / 3600),
		dailyAverage: data.human_readable_daily_average,
		languages
	};
}

async function main() {
	const out = load();
	for (const [key, job] of [
		['github', contributions],
		['wakatime', wakatime]
	]) {
		try {
			out[key] = await job();
			console.log(`${key}: ok`);
		} catch (err) {
			console.warn(`${key}: keeping previous value (${err.message})`);
		}
	}
	out.fetchedAt = new Date().toISOString();
	writeFileSync(OUT_FILE, JSON.stringify(out, null, '\t') + '\n');
}

main();
