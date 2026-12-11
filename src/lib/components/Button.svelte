<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		class?: ClassValue;
		children: Snippet;
		type?: 'button' | 'submit' | 'reset';
		onclick?: () => void;
	}

	let { children, type, onclick, class: className }: Props = $props();
</script>

<button
	{type}
	{onclick}
	class={[
		'cursor-pointer rounded-lg bg-purple-950 p-2 preset-3 text-white transition-colors hover:bg-purple-950/90 focus-visible:ring-2 focus-visible:ring-purple-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:bg-purple-950/80',
		className
	]}
>
	{#if children}
		{@render children()}
	{/if}
</button>
