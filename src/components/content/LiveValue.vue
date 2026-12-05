<template>
	<span>{{ text }}</span>
</template>

<script setup lang="ts">
import { ERAS, LANGUAGES, REPOS_COUNTED, TOTAL_COMMITS, WAKATIME } from '~/data/timeline';

const props = defineProps<{ k: string; round?: number | string }>();

const { contributions, load } = useLiveStats();
onMounted(load);

const value = computed(() => {
	if (props.k === 'contributions') return contributions.value;
	if (props.k === 'commits') return TOTAL_COMMITS;
	if (props.k === 'commits2026') return ERAS[ERAS.length - 1]!.commits;
	if (props.k === 'repos') return REPOS_COUNTED;
	if (props.k === 'wakaHours') return WAKATIME.totalHours;
	if (props.k.startsWith('hours:'))
		return LANGUAGES.find((l) => l.name === props.k.slice(6))?.hours ?? 0;
	return 0;
});

const text = computed(() => {
	const step = Number(props.round) || 1;
	return (Math.floor(value.value / step) * step).toLocaleString('en-US');
});
</script>
