<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import CardLogo from '../assets/images/card-logo.svg?component';

	interface Props {
		class?: ClassValue;
		cardNumber: string;
		cardholderName: string;
		expMm: string;
		expYy: string;
	}

	let { class: className, cardNumber, cardholderName, expMm, expYy }: Props = $props();

	const addZero = (e: string) => {
		if (e.length === 1) {
			return `0${e}`;
		} else {
			return e;
		}
	};
</script>

<div
	aria-hidden="true"
	class={[
		"flex h-[9.763125rem] w-[17.8125rem] items-center bg-[url('../lib/assets/images/bg-card-front.png')] bg-contain bg-no-repeat p-2 text-white",
		className
	]}
>
	<div class="flex w-full flex-col gap-5">
		<CardLogo aria-hidden="true" class="h-3.5 w-[3.235625rem]" />
		<div class="flex flex-col gap-2">
			<span class="preset-2">{cardNumber}</span>
			<div class="flex items-end justify-between preset-7 uppercase">
				<span class="truncate">{cardholderName}</span>
				<span>{addZero(expMm)}/{addZero(expYy)}</span>
			</div>
		</div>
	</div>
</div>
