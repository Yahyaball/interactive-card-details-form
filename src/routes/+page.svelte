<script lang="ts">
	import Complete from '#lib/assets/images/icon-complete.svg?component';
	import Button from '#lib/components/Button.svelte';
	import CardBack from '#lib/components/CardBack.svelte';
	import CardFront from '#lib/components/CardFront.svelte';
	import Form from '#lib/components/Form.svelte';
	import { untrack } from 'svelte';
	import { superForm } from 'sveltekit-superforms';

	function formatCardNumber(v: string) {
		const digits = v.replace(/\s+/g, '').slice(0, 16);
		return digits.replace(/(.{4})(?=.)/g, '$1 ');
	}

	let cardNumber = $state('');

	let { data } = $props();

	const { form, enhance, message, errors, reset } = superForm(
		untrack(() => data.form),
		{ dataType: 'json', resetForm: false, autoFocusOnError: true }
	);

	const expiryError = $derived($errors.expiry?.month?.[0] ?? $errors.expiry?.year?.[0]);

	function focusOnMount(node: HTMLElement) {
		requestAnimationFrame(() => node.focus({ preventScroll: true }));
	}
</script>

<header
	class="flex h-30 flex-col items-center bg-[url('../lib/assets/images/bg-main-mobile.png')] bg-cover bg-no-repeat pt-4"
>
	<div class="flex flex-col items-end">
		<CardBack cvc={$form.cvc || '000'} />
		<CardFront
			cardholderName={$form.cardholderName || 'Jane Appleseed'}
			cardNumber={formatCardNumber($form.cardNumber) || '0000 0000 0000 0000'}
			expMm={$form.expiry.month || '00'}
			expYy={$form.expiry.year || '00'}
			class="z-10 -mt-8.75 mr-6.5"
		/>
	</div>
</header>
<main class="mt-[91px]">
	<form use:enhance method="POST" class="flex flex-col gap-3 px-3">
		{#if $message}
			<div class="flex flex-col items-center gap-4">
				<Complete aria-hidden="true" class="size-10" />
				<div class="flex w-full flex-col gap-6 text-center">
					<div class="flex flex-col gap-2">
						<h1 use:focusOnMount class="preset-1 uppercase" tabindex="-1" role="status">
							Thank you!
						</h1>
						<p class="preset-3 text-gray-400">{$message}</p>
					</div>
					<Button type="button" onclick={() => reset()} class="w-full">Continue</Button>
				</div>
			</div>
		{:else}
			<Form
				label="Cardholder name"
				placeholder="e.g. Jane Appleseed"
				bind:value={$form.cardholderName}
				error={$errors.cardholderName?.[0]}
			/>
			<Form
				label="Card number"
				placeholder="e.g. 1234 5678 9123 0000"
				bind:value={
					() => $form.cardNumber,
					(v) => {
						$form.cardNumber = formatCardNumber(v);
					}
				}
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
				/>
			</div>
			<Button type="submit">Confirm</Button>
		{/if}
	</form>
</main>

<style>
	@reference "./layout.css";
	:global(body) {
		@apply bg-white text-purple-950;
	}
</style>
