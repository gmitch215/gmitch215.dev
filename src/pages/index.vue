<template>
	<div>
		<JourneyHud :progress="journey" />

		<div
			ref="region"
			class="relative"
		>
			<div class="pointer-events-none sticky top-0 h-screen overflow-hidden">
				<SpaceScene :progress="journey" />
			</div>

			<div class="relative z-10 mt-[-100vh]">
				<section
					class="flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16 text-center"
				>
					<img
						:src="gravatarUrl(240)"
						alt="Gregory R. Mitchell"
						width="144"
						height="144"
						class="ring-primary/50 motion-preset-fade motion-duration-500 mb-6 size-36 rounded-full object-cover shadow-2xl shadow-black/60 ring-4"
					/>
					<p
						class="text-dimmed motion-preset-fade motion-duration-500 mb-3 font-mono text-xs tracking-widest uppercase sm:text-sm"
					>
						b. 2008 / Chicagoland / Dartmouth '30
					</p>
					<h1
						class="font-display motion-preset-slide-up motion-duration-700 text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl"
					>
						<span class="text-gradient-brand">Gregory Mitchell</span>
					</h1>
					<p
						class="text-toned motion-preset-fade motion-delay-200 motion-duration-500 mt-4 max-w-2xl text-base leading-relaxed drop-shadow-lg sm:text-lg"
					>
						world's okayest developer
					</p>
					<p
						class="text-toned motion-preset-fade motion-delay-500 motion-duration-500 mt-3 max-w-xl text-sm drop-shadow-lg sm:text-base"
					>
						big software nerd, obnoxious f1 fan, sunglasses enthusiast, and quite extroverted
					</p>

					<div class="mt-9 flex flex-wrap items-center justify-center gap-3">
						<UButton
							to="#story"
							size="lg"
							color="primary"
							icon="i-lucide-rocket"
							@click="warp()"
							>Begin the Journey</UButton
						>
						<UButton
							to="https://gmitch215.blog"
							target="_blank"
							rel="noopener"
							size="lg"
							color="secondary"
							icon="i-lucide-book-open"
							>Read the Blog</UButton
						>
						<UButton
							to="/cv"
							size="lg"
							color="neutral"
							variant="outline"
							icon="i-lucide-file-text"
							>View CV</UButton
						>
						<UButton
							to="/support"
							size="lg"
							color="neutral"
							variant="ghost"
							icon="i-lucide-heart"
							>Support</UButton
						>
					</div>

					<figure
						class="motion-preset-fade motion-delay-700 motion-duration-500 mt-10 flex flex-col items-center"
					>
						<NuxtImg
							src="/pictures/gregory-cpu.png"
							alt="Gregory examining a CPU die"
							width="160"
							height="160"
							sizes="160px"
							class="size-32 -rotate-2 rounded-lg border border-white/15 object-cover shadow-xl sm:size-40"
						/>
						<figcaption class="text-dimmed mt-3 max-w-xs font-mono text-xs italic">
							yes, that is me squinting at a CPU. i do that for fun.
						</figcaption>
					</figure>

					<NuxtLink
						to="#story"
						aria-label="Scroll to story"
						class="text-dimmed hover:text-primary absolute bottom-8 animate-bounce transition"
					>
						<UIcon
							name="i-lucide-chevrons-down"
							class="size-6"
						/>
					</NuxtLink>
				</section>

				<section class="mx-auto max-w-6xl px-6 py-10">
					<div class="plate plate-accent grid grid-cols-2 gap-x-4 gap-y-10 p-8 sm:grid-cols-3">
						<StatCounter
							v-for="s in STATS"
							:key="s.label"
							:value="statValue(s)"
							:prefix="s.prefix"
							:suffix="s.suffix"
							:label="s.label"
							:footnote="s.footnote"
						/>
					</div>
				</section>

				<div
					id="story"
					class="scroll-mt-16"
				>
					<template v-if="story">
						<div
							v-for="c in story"
							:id="`chapter-${c.order}`"
							:key="c.id ?? c.order"
							class="scroll-mt-16"
						>
							<Chapter :chapter="c as any" />
						</div>
					</template>
				</div>
			</div>
		</div>

		<section class="mx-auto max-w-4xl px-6 py-24">
			<ScrollReveal class="text-center">
				<p class="text-primary font-mono text-sm tracking-widest uppercase">Telemetry</p>
				<h2 class="font-display mt-2 text-3xl font-bold sm:text-4xl">The Curve Gives It Away</h2>
				<p class="text-muted mx-auto mt-3 max-w-xl">
					A trickle at eleven, then about 2,000 commits a year for four years. Then 2026 happened:
					{{ latest.commits.toLocaleString('en-US') }} through {{ CENSUS_DATE }}, more than 2024 and
					2025 put together.
				</p>
			</ScrollReveal>
			<ScrollReveal
				:delay="120"
				class="plate plate-accent mt-8 p-4 sm:p-8"
			>
				<CommitCurve />
			</ScrollReveal>
		</section>

		<section class="relative mx-auto max-w-3xl px-6 pb-24 text-center">
			<ScrollReveal>
				<h2 class="font-display text-3xl font-bold sm:text-4xl">
					<span class="text-gradient-brand">Keep Moving Forward.</span>
				</h2>
				<p class="text-muted mx-auto mt-4 max-w-xl">
					{{ contributions.toLocaleString('en-US') }} contributions and counting, and yes, a fair
					number are dependency bumps. The good stuff is on the projects page.
				</p>
				<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
					<UButton
						to="/projects"
						size="lg"
						color="primary"
						icon="i-lucide-folder-git-2"
						>Explore the Projects</UButton
					>
					<UButton
						to="/support"
						size="lg"
						color="neutral"
						variant="outline"
						icon="i-lucide-heart"
						>Support the Work</UButton
					>
				</div>
			</ScrollReveal>
		</section>
	</div>
</template>

<script setup lang="ts">
import { PLANETS, arrival } from '~/data/planets';
import { CENSUS_DATE, ERAS, STATS } from '~/data/timeline';

const latest = ERAS[ERAS.length - 1]!;
const { contributions, load: loadStats } = useLiveStats();
onMounted(loadStats);

const { data: story } = await useAsyncData('story-chapters', () =>
	queryCollection('story').order('order', 'ASC').all()
);

const { warp } = useWarp();

const gh = useGitHub();
onMounted(() => gh.load());
const statValue = (s: (typeof STATS)[number]) => {
	if (s.key === 'stars') return gh.starsFor('gmitch215/MobChip', s.value) ?? s.value;
	if (s.key === 'contributions') return contributions.value;
	return s.value;
};

const region = ref<HTMLElement | null>(null);
const { top, height } = useElementBounding(region);
const { height: vh } = useWindowSize();
const journey = ref(0);

function stops() {
	const dist = height.value - vh.value;
	const pts: [number, number][] = [[0, 0]];
	for (const p of PLANETS) {
		const el = document.getElementById(`chapter-${p.order}`);
		if (!el) continue;
		const r = el.getBoundingClientRect();
		const mid = r.top - top.value + r.height / 2 - vh.value / 2;
		const hold = Math.max(0, (r.height - vh.value * 1.5) / 2);
		for (const s of hold ? [mid - hold, mid + hold] : [mid]) {
			if (s > pts[pts.length - 1]![0]) pts.push([s, arrival(p.order)]);
		}
	}
	pts.push([Math.max(dist, pts[pts.length - 1]![0] + 1), 1]);
	return pts;
}

function update() {
	if (height.value - vh.value <= 0) return;
	const s = -top.value;
	const pts = stops();
	if (s <= 0) return void (journey.value = 0);
	for (let i = 1; i < pts.length; i++) {
		const [s1, p1] = pts[i]!;
		if (s <= s1) {
			const [s0, p0] = pts[i - 1]!;
			return void (journey.value = p0 + ((s - s0) / (s1 - s0)) * (p1 - p0));
		}
	}
	journey.value = 1;
}

watch([top, height, vh], update, { immediate: true });
onMounted(update);

useSeoMeta({
	title: '',
	description: `${PERSON_NAME}, software engineer. ${SITE_DESCRIPTION}. ${MISSION}`
});
</script>
