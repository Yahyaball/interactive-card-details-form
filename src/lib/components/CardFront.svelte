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
		"flex h-[9.763125rem] w-[17.8125rem] items-center bg-[url('../lib/assets/images/bg-card-front.png')] bg-contain bg-no-repeat p-2 text-white md:h-[15.3125rem] md:w-[27.9375rem] md:px-4 md:py-3",
		className
	]}
>
	<div class="flex w-full flex-col gap-5 md:gap-8">
		<CardLogo
			aria-hidden="true"
			class="h-3.5 w-[3.235625rem] md:h-[2.9375rem] md:w-[5.255625rem]"
		/>
		<div class="flex flex-col gap-2 md:gap-3">
			<span class="preset-2 md:preset-1">{cardNumber}</span>
			<div class="flex items-end justify-between preset-7 uppercase md:preset-4">
				<span class="truncate">{cardholderName}</span>
				<span>{addZero(expMm)}/{addZero(expYy)}</span>
			</div>
		</div>
	</div>
</div>
