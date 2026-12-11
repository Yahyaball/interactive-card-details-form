<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		cvc: string;
		class?: ClassValue;
	}

	let { class: className, cvc }: Props = $props();
</script>

<div
	aria-hidden="true"
	class={[
		"relative h-[9.763125rem] w-[17.8125rem] bg-[url('../lib/assets/images/bg-card-back.png')] bg-contain bg-no-repeat text-white",
		className
	]}
>
	<span class="absolute top-[4.425rem] right-4.75 text-end preset-7">{cvc}</span>
</div>
