<script>
  import { brand } from '$lib/site'
  import List from '$lib/List.svelte'
  import Plane from '$lib/Plane.svelte'
  import Purpose from '$lib/Purpose.svelte'
  import Contact from '$lib/Contact.svelte'
  let { data } = $props()
  let title = $derived(data.title ? data.title + ' · ' + brand : brand)
  let description = $derived(
    data.entry?.summary ||
      data.entry?.title ||
      ({
        Projects: 'Software projects from Executive Functions.',
        Portfolio: 'Professional and academic work by Grant Weldon.',
        Blog: 'Writing from Executive Functions.',
      }[data.title] ??
        'Right-sized solutions for everyday burdens.'),
  )
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} /><meta
    property="og:description"
    content={description}
  />
  <meta property="og:type" content={data.entry?.section === 'blog' ? 'article' : 'website'} />
  {#if data.path === '/missing/'}<meta name="robots" content="noindex" />{:else}
    <link rel="canonical" href={data.origin + data.path} /><meta
      property="og:url"
      content={data.origin + data.path}
    />{/if}
  {#if data.nav.some((n) => n.name === 'Blog')}<link
      rel="alternate"
      type="application/rss+xml"
      href="/rss.xml"
    />{/if}
</svelte:head>
{#key data.path}
  {#if data.path === '/'}
    <section class="hero">
      <div class="intro">
        <p>Executive Functions OH LLC</p>
        <span>Software studio &amp; publisher</span>
      </div>
      <h1>Why be frustrated<br /> when you can be<br /> ƒ<small>(x)</small>nctional?</h1>
      <a class="explore" href="#philosophy">
        <svg aria-hidden="true" width="22" height="32" viewBox="0 0 22 32">
          <path d="M11 1V30M1 20L11 30L21 20" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>Our philosophy
      </a>
    </section>
    <section id="philosophy" class="split">
      <h2>Right-sized solutions for everyday burdens</h2>
      <div>
        <p>
          A system can work and still waste time. A few extra steps might barely register the first
          time. Repeat them every day, across a team, and the cost adds up.
        </p>
        <p>
          We look for the friction points people accept as unavoidable. 
          Sometimes all it takes is one well-placed change to make an entire workflow more productive.
        </p>
      </div>
    </section>
    <div class="divider"><Plane /></div>
    <section class="light">
      <h2>Selected projects</h2>
      <List items={data.items} /><a class="more" href="/projects/">All projects →</a>
    </section>
    <Purpose /><a class="more about" href="/about/">About the studio →</a>
  {:else}
    <article class={data.theme}>
      <h1>{data.title}</h1>
      {#if data.entry}
        {#if data.entry.date}<time>{data.entry.date}</time>{/if}
        <div class="prose">
          {@html data.entry.html}{#if data.path === '/about/'}<Contact />{/if}
        </div>
        {#if data.items.length}<h2>Related</h2>
          <List items={data.items} />{/if}
      {:else if data.path === '/missing/'}<p>
          This page could not be found. <a href="/">Return home</a>
        </p>
      {:else if data.path === '/projects/'}
        <List items={data.items.filter((item) => !item.misc)} />
        {#if data.items.some((item) => item.misc)}<h2>Other utilities</h2>
          <List items={data.items.filter((item) => item.misc)} />{/if}
      {:else if data.items.length}<List items={data.items} />
      {:else}<p>No portfolio entries have been published.</p>
        <a class="more" href="/projects/">Explore studio projects →</a>{/if}
    </article>
    {#if data.path === '/about/'}<Purpose />{/if}
  {/if}
{/key}
