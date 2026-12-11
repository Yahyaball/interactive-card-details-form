<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		type?: 'button' | 'submit' | 'reset';
	}

	let { children, type }: Props = $props();
</script>

<button {type} class="rounded-lg bg-purple-950 p-2 preset-3 text-white">
	{#if children}
		{@render children()}
	{/if}
</button>
