<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import CardLogo from '../assets/images/card-logo.svg?component';

	interface Props {
		class?: ClassValue;
		cardNumber: string;
		cardholderName: string;
		expMm: number;
		expYy: number;
	}

	let { class: className, cardNumber, cardholderName, expMm, expYy }: Props = $props();

	const addZero = (e: number) => {
		if (String(e).length === 1) {
			return `0${String(e)}`;
		} else {
			return String(e);
		}
	};
</script>

<div
	aria-hidden="true"
	class={[
		"flex min-h-[9.763125rem] min-w-[17.8125rem] items-center bg-[url('../lib/assets/images/bg-card-front.png')] bg-contain bg-no-repeat p-2 text-white",
		className
	]}
>
	<div class="flex flex-col gap-5">
		<CardLogo aria-hidden="true" class="h-3.5 w-[3.235625rem]" />
		<div class="flex flex-col gap-2">
			<span class="preset-2">{cardNumber}</span>
			<div class="flex justify-between preset-7 uppercase">
				<span>{cardholderName}</span>
				<span>{addZero(expMm)}/{addZero(expYy)}</span>
			</div>
		</div>
	</div>
</div>
