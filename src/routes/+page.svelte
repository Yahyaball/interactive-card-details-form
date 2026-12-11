<script lang="ts">
	import Complete from '#lib/assets/images/icon-complete.svg?component';
	import Button from '#lib/components/Button.svelte';
	import CardBack from '#lib/components/CardBack.svelte';
	import CardFront from '#lib/components/CardFront.svelte';
	import Form from '#lib/components/Form.svelte';
	import { tick } from 'svelte';
	import { creditCardForm } from '#lib/schemas/creditCard.ts';
	import { defaults, superForm } from 'sveltekit-superforms';
	import { zod4 } from 'sveltekit-superforms/adapters';

	function formatCardNumber(v: string) {
		const digits = v.replace(/\s+/g, '').slice(0, 16);
		return digits.replace(/(.{4})(?=.)/g, '$1 ');
	}

	let cardholderInput = $state<HTMLInputElement>();
	let isSubmitted = $state(false);

	const { form, enhance, message, errors, reset } = superForm(defaults(zod4(creditCardForm)), {
		SPA: true,
		validators: zod4(creditCardForm),
		dataType: 'json',
		resetForm: false,
		invalidateAll: false,
		autoFocusOnError: true,
		onUpdate({ form }) {
			if (form.valid) {
				isSubmitted = true;
			}
		}
	});

	const expiryError = $derived($errors.expiry?.month?.[0] ?? $errors.expiry?.year?.[0]);

	function focusOnMount(node: HTMLElement) {
		requestAnimationFrame(() => node.focus({ preventScroll: true }));
	}

	async function handleReset() {
		isSubmitted = false;
		reset();
		await tick();
		cardholderInput?.focus();
	}
</script>

<header
	class="relative flex h-30 flex-col items-center bg-[url('../lib/assets/images/bg-main-mobile.png')] bg-cover bg-no-repeat pt-4 md:h-42.5 lg:h-dvh lg:flex-1/3 lg:justify-center lg:bg-[url('../lib/assets/images/bg-main-desktop.png')]"
>
	<div class="absolute flex flex-col items-end lg:ml-[75%] lg:flex-col-reverse lg:gap-4">
		<CardBack cvc={$form.cvc || '000'} />
		<CardFront
			cardholderName={$form.cardholderName || 'Jane Appleseed'}
			cardNumber={formatCardNumber($form.cardNumber) || '0000 0000 0000 0000'}
			expMm={$form.expiry.month || '00'}
			expYy={$form.expiry.year || '00'}
			class="z-10 -mt-8.75 mr-6.5 md:-mt-13.5 md:mr-11.25 lg:mt-0"
		/>
	</div>
</header>
<main
	class="mt-[5.6875rem] flex justify-center pb-4 md:mt-[9.0625rem] lg:mt-0 lg:flex-2/3 lg:items-center lg:justify-start lg:pb-0 lg:pl-[25%]"
>
	<div class="w-[clamp(20.438rem,17.098rem+14.249vw,23.938rem)]">
		{#if isSubmitted}
			<div class="flex flex-col items-center gap-4">
				<Complete aria-hidden="true" class="size-10" />
				<div class="flex w-full flex-col gap-6 text-center">
					<div class="flex flex-col gap-2">
						<h1
							use:focusOnMount
							aria-describedby="success-message"
							class="preset-1 uppercase"
							tabindex="-1"
						>
							Thank you!
						</h1>
						<p id="success-message" class="preset-3 text-gray-400">We've added your card details</p>
					</div>
					<Button type="button" onclick={handleReset} class="w-full">Continue</Button>
				</div>
			</div>
		{:else}
			<h1 id="page-title" class="sr-only">Interactive card details form</h1>
			<form use:enhance method="POST" aria-labelledby="page-title" class="flex flex-col gap-3">
				<Form
					label="Cardholder name"
					placeholder="e.g. Jane Appleseed"
					bind:value={$form.cardholderName}
					bind:inputElement={cardholderInput}
					name="cardholderName"
					autocomplete="cc-name"
					error={$errors.cardholderName?.[0]}
				/>
				<Form
					label="Card number"
					placeholder="e.g. 1234 5678 9123 0000"
					bind:value={
						() => formatCardNumber($form.cardNumber),
						(v) => {
							$form.cardNumber = formatCardNumber(v);
						}
					}
					name="cardNumber"
					autocomplete="cc-number"
					error={$errors.cardNumber?.[0]}
					inputmode="numeric"
				/>
				<div class="flex gap-3">
					<div class="flex-3/5">
						<fieldset>
							<legend class="pb-1 preset-5 uppercase">Exp. date (MM/YY)</legend>
							<div class="flex flex-col gap-1">
								<div class="flex gap-1">
									<Form
										label="month"
										placeholder="MM"
										bind:value={$form.expiry.month}
										invalid={Boolean($errors.expiry?.month?.[0])}
										hideLabel
										customId="expiry-error"
										maxlength={2}
										inputmode="numeric"
										name="expiryMonth"
										autocomplete="cc-exp-month"
									/>
									<Form
										label="year"
										placeholder="YY"
										bind:value={$form.expiry.year}
										invalid={Boolean($errors.expiry?.year?.[0])}
										hideLabel
										customId="expiry-error"
										maxlength={2}
										inputmode="numeric"
										name="expiryYear"
										autocomplete="cc-exp-year"
									/>
								</div>
								<span role="alert" class="preset-6 text-red-400" id="expiry-error">
									{expiryError}
								</span>
							</div>
						</fieldset>
					</div>
					<Form
						label="cvc"
						placeholder="e.g. 123"
						bind:value={$form.cvc}
						error={$errors.cvc?.[0]}
						class="flex-2/5"
						maxlength={4}
						inputmode="numeric"
						name="cvc"
						autocomplete="cc-csc"
					/>
				</div>
				<Button type="submit">Confirm</Button>
			</form>
		{/if}
	</div>
</main>

<style>
	@reference "./layout.css";
	:global(body) {
		@apply bg-white text-purple-950 lg:flex lg:min-w-dvw;
	}
</style>
