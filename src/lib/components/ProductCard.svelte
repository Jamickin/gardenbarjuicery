<script lang="ts">
  import type { GardenProduct } from '$lib/data/products';
  import { formatUsd } from '$lib/data/products';

  const { product, compact = false } = $props<{ product: GardenProduct; compact?: boolean }>();
</script>

<article class={`card product-card ${compact ? 'product-card--compact' : ''}`}>
  <a class="media" href={`/shop/${product.id}`}>
    <img src={product.image} alt={product.name} loading="lazy" />
  </a>
  <div class="pad">
    {#if product.badge}<div class="eyebrow">{product.badge}</div>{/if}
    <h3><a href={`/shop/${product.id}`}>{product.name}</a></h3>
    <div class="muted">{product.subtitle}</div>
    <div class="price" style="margin-top:0.5rem;">{formatUsd(product.price)}</div>
    <a class="btn" href={`/shop/${product.id}`} style="margin-top:0.9rem; width:100%; display:block; text-align:center;">View options</a>
  </div>
</article>
