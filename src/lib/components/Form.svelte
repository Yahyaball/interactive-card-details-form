<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		class?: ClassValue;
		label?: string;
		placeholder?: string;
		value?: string;
		error?: string | undefined;
		invalid?: boolean;
		hideLabel?: boolean;
		customId?: string;
	}

	let {
		class: className,
		label,
		placeholder,
		error,
		invalid,
		hideLabel,
		customId,
		value = $bindable('')
	}: Props = $props();

	const id = $props.id();
</script>

<div class={['flex flex-col gap-1', className]}>
	{#if label}
		<label for={id} class={['preset-5 uppercase', hideLabel ? 'sr-only' : '']}>{label}</label>
	{/if}
	<div class="inline-block rounded-lg bg-transparent p-px focus-within:bg-gradient-2">
		<input
			{id}
			type="text"
			{placeholder}
			aria-invalid={invalid ?? Boolean(error)}
			aria-describedby={customId ?? `${id}-error`}
			class="w-full rounded-lg bg-white px-2 py-1 preset-3 text-purple-950 ring-1 ring-gray-200 outline-none ring-inset placeholder:opacity-25 focus:ring-transparent not-focus:aria-invalid:ring-red-400"
			bind:value
		/>
	</div>
	<span
		role="alert"
		id={`${id}-error`}
		class={['preset-6 text-red-400', Boolean(error) ? '' : 'hidden']}
	>
		{error}
	</span>
</div>
