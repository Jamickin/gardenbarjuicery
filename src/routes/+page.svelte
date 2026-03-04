<script lang="ts">
  import { onMount } from 'svelte';
  import { featuredProducts } from '$lib/data/products';

  const categoryCards = [
    { title: 'Super Detox Smoothies', strap: 'Bright. Light. Fruity.', href: '/collections/detox' },
    { title: 'Energy Boosting Smoothies', strap: 'Cleansing. Refreshing. Flavourful.', href: '/collections/energy' }
  ];

  const lifestyleSlides = [
    {
      eyebrow: 'Delicious',
      title: 'Freshly Blended Goodness',
      copy: 'Fuel your day with smoothies made from real, vibrant ingredients. From energizing morning blends to refreshing afternoon pick-me-ups.'
    },
    {
      eyebrow: 'Best of both',
      title: 'Flavor Meets Nutrition',
      copy: 'Our smoothies are crafted to deliver a powerful mix of vitamins, minerals, and plant-based goodness for every mood and moment.'
    },
    {
      eyebrow: 'Perfect for you',
      title: 'Smoothies for Every Lifestyle',
      copy: 'Discover flavors that fit seamlessly into your routine while keeping health deliciously simple.'
    }
  ];

  const storyRail = [
    { title: 'Peanut & Banana', price: '$2.99' },
    { title: 'Cucumber & Melon', price: '$1.99' },
    { title: 'Peach & Pineapple', price: '$2.99' },
    { title: 'Avocado & Apple', price: '$2.99' }
  ];

  const blogCards = [
    {
      title: 'Post-Workout Recovery: The Power of Smoothies',
      copy: "After a strenuous workout, it's crucial to nourish your body with the right nutrients for optimal recovery.",
      meta: 'April 15, 2025  •  2 min read'
    },
    {
      title: 'Mango & Coconut Island Cooler',
      copy: 'Flavour base: Mango and Coconut. Category: Energy Boosting. Ingredients include orange juice and natural coconut.',
      meta: 'April 15, 2025  •  1 min read'
    },
    {
      title: 'Kid-Friendly Smoothies Even Picky Eaters Will Love',
      copy: 'Getting kids to eat fruit and veggies can be tough. Smoothies are a great way to sneak in goodness.',
      meta: 'April 15, 2025  •  1 min read'
    }
  ];

  const rotatingCategoryThemes = ['theme-energy', 'theme-detox', 'theme-green'];

  let activeLifestyleSlide = $state(0);
  let activeCategoryBackground = $state(0);

  onMount(() => {
    const lifestyleInterval = setInterval(() => {
      activeLifestyleSlide = (activeLifestyleSlide + 1) % lifestyleSlides.length;
    }, 4200);

    const categoryInterval = setInterval(() => {
      activeCategoryBackground = (activeCategoryBackground + 1) % rotatingCategoryThemes.length;
    }, 3600);

    return () => {
      clearInterval(lifestyleInterval);
      clearInterval(categoryInterval);
    };
  });
</script>

<section class="flow-hero no-image-surface">
  <div class="flow-hero-copy">
    <h1>Complete 100% plant-powered goodness</h1>
    <a class="btn btn-solid" href="/shop">Shop now</a>
  </div>
</section>

<section class="section flow-categories">
  <div class="split-categories">
    {#each categoryCards as card}
      <a class="category-tile" href={card.href}>
        <div class="category-image no-image-surface"></div>
        <div class="category-strap">{card.strap}</div>
        <h2>{card.title}</h2>
      </a>
    {/each}
  </div>
</section>

<section class="section lifestyle-slideshow">
  <div class="lifestyle-media-wrap">
    <div class="lifestyle-layer back no-image-surface"></div>
    <div class="lifestyle-layer mid no-image-surface"></div>
    <div class="lifestyle-layer front no-image-surface"></div>
  </div>
  <div class="lifestyle-copy">
    <div class="eyebrow-strong">{lifestyleSlides[activeLifestyleSlide].eyebrow}</div>
    <h2>{lifestyleSlides[activeLifestyleSlide].title}</h2>
    <p>{lifestyleSlides[activeLifestyleSlide].copy}</p>
  </div>
</section>

<section class="section week-offer">
  <div class="week-offer-bottle no-image-surface"></div>
  <div class="week-offer-copy">
    <h2>7 days. 7 smoothies.</h2>
    <p>Order a smoothie for every day of the week and we will give you the weekend smoothies for free.</p>
    <a class="btn btn-dark" href="/shop">Shop now</a>
  </div>
</section>

<section class="section story-rail-wrap">
  <div class="story-rail">
    {#each storyRail as item}
      <article class="story-card no-image-surface">
        <div class="story-card-overlay">
          <div>
            <h3>{item.title}</h3>
            <p>From {item.price}</p>
          </div>
        </div>
      </article>
    {/each}
  </div>
</section>

<section class="section sale-tiles">
  <div class="sale-grid">
    <a class="sale-card no-image-surface" href="/collections/detox"><span>Up to 15% off Detox smoothies</span></a>
    <a class="sale-card no-image-surface" href="/collections/energy"><span>Up to 30% off Energy Boosting smoothies</span></a>
  </div>

  <div class="section-head flow-head">
    <h2>Best selling smoothies</h2>
    <a class="btn btn-dark" href="/shop">View all</a>
  </div>

  <div class="flow-product-grid">
    {#each [...featuredProducts, featuredProducts[0]] as product}
      <article class="card product-card">
        <div class="media no-image-surface"></div>
        <div class="pad">
          {#if product.badge}<div class="eyebrow">{product.badge}</div>{/if}
          <h3>{product.name}</h3>
          <div class="price">${product.price.toFixed(2)}</div>
          <a class="btn" href={`/shop/${product.id}`}>View options</a>
        </div>
      </article>
    {/each}
  </div>
</section>

<section class="section know-us-banner no-image-surface">
  <div class="know-us-content">
    <h2>Get to know us</h2>
    <p>Meet the team, discover what goes into our award winning smoothies, hear our origin story and have your burning questions answered.</p>
    <ul>
      <li>Whats so special about our suppliers?</li>
      <li>How do we make delivery carbon neutral?</li>
      <li>Where are our smoothies made?</li>
    </ul>
    <a class="btn btn-light" href="/about">Read more</a>
  </div>
</section>

<section class="section fitness-section">
  <h2>Fuel your fitness journey</h2>
  <p class="fitness-intro">Our smoothies provide the necessary nutrients for pre-workout energy, post-workout recovery and overall well-being.</p>
  <div class="fitness-grid">
    <article class="fitness-image no-image-surface"></article>
    <article class="fitness-product-card"><div class="fitness-tag">Best for pre-workout</div><div class="no-image-surface"></div></article>
    <article class="fitness-product-card"><div class="fitness-tag">Best for post-workout</div><div class="no-image-surface"></div></article>
  </div>
</section>

<section class={`section category-rotator ${rotatingCategoryThemes[activeCategoryBackground]}`}>
  <div class="category-rotator-indicator"></div>
  <div class="category-rotator-links">
    <a href="/collections/energy" onmouseenter={() => (activeCategoryBackground = 0)} class:active-link={activeCategoryBackground === 0}>Energy Boosting smoothies</a>
    <a href="/collections/detox" onmouseenter={() => (activeCategoryBackground = 1)} class:active-link={activeCategoryBackground === 1}>Super Detox smoothies</a>
    <a href="/collections/green" onmouseenter={() => (activeCategoryBackground = 2)} class:active-link={activeCategoryBackground === 2}>Super Green smoothies</a>
  </div>
</section>

<section class="section blog-section">
  <h2>From the blog</h2>
  <div class="blog-grid">
    {#each blogCards as post}
      <article class="blog-card">
        <div class="no-image-surface" style="aspect-ratio:16/9;"></div>
        <div class="blog-meta">{post.meta}</div>
        <h3>{post.title}</h3>
        <p>{post.copy}</p>
        <a href="/about">Read more</a>
      </article>
    {/each}
  </div>
</section>

<section class="week-feature-parallax no-image-surface">
  <h2>Smoothie of the week</h2>
</section>

<section class="section product-spotlight">
  <div class="spotlight-media">
    <div class="no-image-surface" style="aspect-ratio:1/1;"></div>
    <div class="spotlight-thumbs"><span></span><span></span><span></span><span></span><span></span></div>
  </div>
  <div class="spotlight-copy">
    <h2>Mango & Coconut</h2>
    <div class="spotlight-price">$5.99</div>
    <p>Tax included. Shipping calculated at checkout.</p>
    <div class="size-label">Size</div>
    <div class="size-options"><button class="active-size">500ml</button><button>330ml</button><button>250ml</button></div>
    <button class="btn btn-dark full-width">Add to cart</button>
    <button class="btn btn-dark full-width btn-secondary">Buy it now</button>
    <p>This tropical smoothie is a refreshing and healthy treat, combining the sweetness of mango with the creaminess of coconut.</p>
  </div>
</section>

<section class="youtube-section no-image-surface">
  <div class="youtube-copy">
    <h2>We're on Youtube</h2>
    <p>Meet the team and dive deeper into everything we have to share on our brand new YouTube channel.</p>
    <p>Alongside getting to know the friendly faces behind our smoothies, you'll discover fresh ideas for your everyday routine.</p>
    <a class="btn btn-light" href="/about">Be inspired</a>
  </div>
  <div class="youtube-image-wrap"><div class="no-image-surface" style="aspect-ratio:4/5;"></div></div>
</section>

<section class="map-section-flow no-image-surface">
  <article>
    <h2>Local pickup available</h2>
    <p>Ottawa, 151 O'Connor Street</p>
    <p>Mon - Fri, 8:00am - 6:00pm</p>
    <p>Sat - Sun, 9:00am - 5:00pm</p>
    <a class="btn btn-dark" href="/contact">Get directions</a>
  </article>
</section>