<script lang="ts">
	import Card from '#lib/components/Card.svelte';
</script>

<header class="h-30 bg-[url('../lib/assets/images/bg-main-mobile.png')] bg-cover bg-no-repeat">
	<Card />
</header>

<style>
	@reference "./layout.css";
	:global(body) {
		@apply bg-white text-purple-950;
	}
</style>
