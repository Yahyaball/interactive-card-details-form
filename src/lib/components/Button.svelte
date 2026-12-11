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
	class={['cursor-pointer rounded-lg bg-purple-950 p-2 preset-3 text-white', className]}
>
	{#if children}
		{@render children()}
	{/if}
</button>
