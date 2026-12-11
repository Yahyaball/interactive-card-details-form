<script lang="ts">
	import CardBack from '#lib/components/CardBack.svelte';
	import CardFront from '#lib/components/CardFront.svelte';
	import Form from '#lib/components/Form.svelte';

	let cardholderName = $state('');
	let cardNumber = $state('');

	let formatted = $derived(cardNumber.replace(/(.{4})(?=.)/g, '$1 '));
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
	<form>
		<Form
			label="Cardholder name"
			placeholder="e.g. Jane Appleseed"
			bind:value={
				() => formatted,
				(v) => {
					cardNumber = v.replace(/\s+/g, '').slice(0, 16);
				}
			}
			error="Wrong format, characters only."
		/>
	</form>
</main>

<style>
	@reference "./layout.css";
	:global(body) {
		@apply bg-white text-purple-950;
	}
</style>
