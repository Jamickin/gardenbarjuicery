<script lang="ts">
  type MegaSection = {
    title: string;
    links: { href: string; label: string }[];
    featureImage: string;
    featureTitle: string;
    featureCopy: string;
  };

  const megaMenus: Record<string, MegaSection> = {
    Shop: {
      title: 'Discover',
      links: [
        { href: '/shop', label: 'All smoothies' },
        { href: '/collections/detox', label: 'Super Detox' },
        { href: '/collections/energy', label: 'Energy Boosting' },
        { href: '/collections/green', label: 'Super Green' }
      ],
      featureImage: 'https://source.unsplash.com/1200x700/?smoothie,bottle,green&sig=201',
      featureTitle: 'In season flavours',
      featureCopy: 'Curated rotating blends inspired by your Flow references.'
    },
    About: {
      title: 'Story',
      links: [
        { href: '/about', label: 'About us' },
        { href: '/about', label: 'Our mission' },
        { href: '/contact', label: 'Wholesale enquiries' }
      ],
      featureImage: 'https://source.unsplash.com/1200x700/?organic,fruit,drink&sig=202',
      featureTitle: 'Origin and future vision',
      featureCopy: 'Use this panel for brand story and social proof blocks.'
    },
    'Theme Features': {
      title: 'Templates',
      links: [
        { href: '/', label: 'Homepage sections' },
        { href: '/collections/energy', label: 'Collection template' },
        { href: '/shop/mango-coconut', label: 'Product template' },
        { href: '/contact', label: 'Map + pickup block' }
      ],
      featureImage: 'https://source.unsplash.com/1200x700/?healthy,drink,market&sig=203',
      featureTitle: 'Flow-inspired starter',
      featureCopy: 'Swap in your exact final photography and copy next.'
    }
  };

  const navLinks = [
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Theme Features' }
  ];

  let activeMenu = $state<string | null>(null);
  let mobileOpen = $state(false);
  let closeTimer: ReturnType<typeof setTimeout> | null = null;

  const scheduleClose = () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
    }
    closeTimer = setTimeout(() => {
      activeMenu = null;
      closeTimer = null;
    }, 320);
  };

  const cancelClose = () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  };

  const closeOnBlur = (event: FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (!next || !(event.currentTarget as HTMLElement).contains(next)) {
      activeMenu = null;
    }
  };
</script>

<header class="site-header">
  <div class="top-bar">
    <div class="top-bar-spacer"></div>
    <div>Save up to 50% off with code: FRESH</div>
    <div class="top-bar-social"><span>FB</span><span>X</span><span>IG</span><span>TT</span></div>
  </div>

  <div class="nav-row" onfocusout={closeOnBlur}>
    <nav class="nav-links" onmouseenter={cancelClose} onmouseleave={scheduleClose}>
      {#each navLinks as link}
        <a
          href={link.href}
          onmouseenter={() => (activeMenu = link.label)}
          onfocus={() => (activeMenu = link.label)}
          class:nav-link-active={activeMenu === link.label}
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <button class="mobile-nav-toggle" aria-expanded={mobileOpen} aria-label="Open menu" onclick={() => (mobileOpen = !mobileOpen)}>Menu</button>

    <a class="logo" href="/">FLOW</a>

    <div class="nav-right">
      <span>United States (USD $)</span>
      <div class="nav-right-icons">
        <a href="/shop" aria-label="Search">Search</a>
        <a href="/account" aria-label="Account">Account</a>
        <a href="/about" aria-label="Fav">Fav</a>
        <a href="/shop" aria-label="Cart">Cart</a>
      </div>
    </div>
  </div>

  {#if activeMenu && megaMenus[activeMenu]}
    <div class="mega-panel" role="region" aria-label={`${activeMenu} menu`} onmouseenter={cancelClose} onmouseleave={scheduleClose}>
      <div>
        <div class="eyebrow">{megaMenus[activeMenu].title}</div>
        <ul class="mega-links">
          {#each megaMenus[activeMenu].links as link}
            <li><a href={link.href}>{link.label}</a></li>
          {/each}
        </ul>
      </div>
      <article class="mega-feature card">
        <div class="media"><img src={megaMenus[activeMenu].featureImage} alt={megaMenus[activeMenu].featureTitle} /></div>
        <div class="pad">
          <div class="eyebrow">Featured</div>
          <h3>{megaMenus[activeMenu].featureTitle}</h3>
          <p class="muted">{megaMenus[activeMenu].featureCopy}</p>
        </div>
      </article>
    </div>
  {/if}

  {#if mobileOpen}
    <div class="mobile-menu">
      {#each navLinks as link}<a href={link.href} onclick={() => (mobileOpen = false)}>{link.label}</a>{/each}
      <a href="/collections/detox" onclick={() => (mobileOpen = false)}>Detox collection</a>
      <a href="/collections/energy" onclick={() => (mobileOpen = false)}>Energy collection</a>
      <a href="/collections/green" onclick={() => (mobileOpen = false)}>Green collection</a>
    </div>
  {/if}
</header>