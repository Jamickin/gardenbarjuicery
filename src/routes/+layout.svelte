<script lang="ts">
  import '../app.css';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <title>The Garden Bar</title>
  <meta name="description" content="Flow-inspired starter storefront for The Garden Bar." />
</svelte:head>

<div class="page-shell">
  <SiteHeader />
  {@render children?.()}
  <SiteFooter />
</div>
