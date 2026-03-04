<script lang="ts">
  import ProductCard from '$lib/components/ProductCard.svelte';
  import { categories, products } from '$lib/data/products';
</script>

<section class="section">
  <div class="eyebrow">Shop</div>
  <h1 class="page-title">All Smoothies</h1>
  <p class="muted">Browse the placeholder catalog and swap these blocks with your screenshot-matched imagery and copy.</p>

  <div class="collection-pills">{#each categories as category}<a class="pill" href={`/collections/${category.handle}`}>{category.title}</a>{/each}</div>

  <div class="grid-three" style="margin-top:1rem;">{#each products as product}<ProductCard {product} />{/each}</div>
</section>
