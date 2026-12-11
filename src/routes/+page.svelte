<script lang="ts">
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

	const { form, enhance, message, errors } = superForm(
		untrack(() => data.form),
		{ dataType: 'json' }
	);

	const expiryError = $derived($errors.expiry?.month?.[0] ?? $errors.expiry?.year?.[0]);
</script>

<header
	class="flex h-30 flex-col items-center bg-[url('../lib/assets/images/bg-main-mobile.png')] bg-cover bg-no-repeat pt-4"
>
	<div class="flex flex-col items-end">
		<CardBack cvc="000" />
		<CardFront
			cardholderName="Jane Appleseed"
			cardNumber="0000 0000 0000 0000"
			expMm={0}
			expYy={0}
			class="z-10 -mt-8.75 mr-6.5"
		/>
	</div>
</header>
<main class="mt-[91px]">
	<form use:enhance method="POST" class="flex flex-col gap-3 px-3">
		<Form
			label="Cardholder name"
			placeholder="e.g. Jane Appleseed"
			bind:value={$form.cardholderName}
			error={$errors.cardholderName?.[0]}
		/>
		<Form
			label="Card number"
			placeholder="e.g. Jane Appleseed"
			bind:value={
				() => $form.cardNumber,
				(v) => {
					$form.cardNumber = formatCardNumber(v);
				}
			}
			error={$errors.cardNumber?.[0]}
		/>
		<div class="flex gap-3">
			<div class="flex-3/5">
				<fieldset>
					<legend class="pb-1 preset-5 uppercase">Exp. date (MM/YY)</legend>
					<div class="flex flex-col gap-1">
						<div class="flex gap-1">
							<Form
								label="month"
								placeholder="e.g. Jane Appleseed"
								bind:value={$form.expiry.month}
								invalid={Boolean($errors.expiry?.month?.[0])}
								hideLabel
								customId="expiry-error"
							/>
							<Form
								label="year"
								placeholder="e.g. Jane Appleseed"
								bind:value={$form.expiry.year}
								invalid={Boolean($errors.expiry?.year?.[0])}
								hideLabel
								customId="expiry-error"
							/>
						</div>
						<span role="alert" class="preset-6 text-red-400" id="expiry-error">{expiryError}</span>
					</div>
				</fieldset>
			</div>
			<Form
				label="cvc"
				placeholder="e.g. Jane Appleseed"
				bind:value={$form.cvc}
				error={$errors.cvc?.[0]}
				class="flex-2/5"
			/>
		</div>
		<Button type="submit">Confirm</Button>
	</form>

	{#if $message}
		<span>{$message}</span>
	{/if}
</main>

<style>
	@reference "./layout.css";
	:global(body) {
		@apply bg-white text-purple-950;
	}
</style>
