import { CONTRIBUTIONS } from '~/data/timeline';

const CACHE_KEY = 'gm-contrib-v1';
const TTL = 6 * 3600 * 1000;

export function useLiveStats() {
	const contributions = useState<number>('live-contributions', () => CONTRIBUTIONS);
	const loaded = useState<boolean>('live-contributions-loaded', () => false);

	async function load() {
		if (!import.meta.client || loaded.value) return;
		loaded.value = true;
		try {
			const raw = localStorage.getItem(CACHE_KEY);
			if (raw) {
				const { t, total } = JSON.parse(raw);
				if (total > 0) contributions.value = total;
				if (Date.now() - t < TTL) return;
			}
		} catch {
			/* ignore */
		}
		try {
			const res = await fetch('https://github-contributions-api.jogruber.de/v4/gmitch215');
			if (!res.ok) return;
			const { total } = await res.json();
			const sum = Object.values<number>(total).reduce((a, b) => a + b, 0);
			if (!sum) return;
			contributions.value = sum;
			try {
				localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), total: sum }));
			} catch {
				/* ignore */
			}
		} catch {
			/* keep the baked value */
		}
	}

	return { contributions, load };
}
