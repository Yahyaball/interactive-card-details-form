<script lang="ts">
	import CardFront from '#lib/components/CardFront.svelte';
</script>

<header class="h-30 bg-[url('../lib/assets/images/bg-main-mobile.png')] bg-cover bg-no-repeat">
	<CardFront cardholderName="Jane Appleseed" cardNumber="0000 0000 0000 0000" expMm={0} expYy={0} />
</header>

<style>
	@reference "./layout.css";
	:global(body) {
		@apply bg-white text-purple-950;
	}
</style>
