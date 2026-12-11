<script lang="ts">
	import type { ClassValue, FullAutoFill } from 'svelte/elements';

	interface Props {
		class?: ClassValue;
		label?: string;
		placeholder?: string;
		value?: string;
		error?: string | undefined;
		invalid?: boolean;
		hideLabel?: boolean;
		customId?: string;
		maxlength?: number;
		autocomplete?: FullAutoFill;
		name?: string;
		inputElement?: HTMLInputElement;
		inputmode?:
			| 'none'
			| 'text'
			| 'tel'
			| 'url'
			| 'email'
			| 'numeric'
			| 'decimal'
			| 'search'
			| null
			| undefined;
	}

	let {
		class: className,
		label,
		placeholder,
		error,
		invalid,
		hideLabel,
		customId,
		maxlength,
		autocomplete,
		name,
		inputElement = $bindable(),
		inputmode,
		value = $bindable('')
	}: Props = $props();

	const id = $props.id();
</script>

<div class={['flex flex-col gap-1', className]}>
	{#if label}
		<label for={id} class={['preset-5 uppercase', hideLabel ? 'sr-only' : '']}>{label}</label>
	{/if}
	<div
		class="inline-block rounded-lg bg-transparent p-px focus-within:bg-gradient-2 focus-within:ring-2 focus-within:ring-purple-950 focus-within:ring-offset-2 focus-within:ring-offset-white"
	>
		<input
			{id}
			{maxlength}
			{inputmode}
			{name}
			{autocomplete}
			type="text"
			{placeholder}
			aria-invalid={invalid ?? Boolean(error)}
			aria-required="true"
			aria-describedby={customId ?? `${id}-error`}
			class="w-full rounded-lg bg-white px-2 py-1 preset-3 text-purple-950 ring-1 ring-gray-200 outline-none ring-inset placeholder:opacity-25 focus:ring-transparent not-focus:aria-invalid:ring-red-400"
			bind:this={inputElement}
			bind:value
		/>
	</div>
	<span role="alert" id={`${id}-error`} class={['preset-6 text-red-400', error ? '' : 'sr-only']}>
		{error}
	</span>
</div>
