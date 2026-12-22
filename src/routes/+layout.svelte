<script>
  import 'open-props/sizes.min.css'
  import '@fontsource-variable/noto-sans'
  import '@fontsource-variable/noto-serif/wght-italic.css'
  import './site.css'
  import { page } from '$app/state'
  import Header from '$lib/Header.svelte'
  import Contact from '$lib/Contact.svelte'
  import Wordmark from '$lib/Wordmark.svelte'
  let { data, children } = $props()
  let path = $derived(page.url.pathname)
</script>

<a class="skip" href="#main">Skip to content</a>
<Header home={path === '/'} {path} nav={data.nav} major={data.major} />
<main id="main">{@render children()}</main>
<footer>
  <a href="/" aria-label="Executive ƒ(x)nctions home"><Wordmark compact /></a><span>
    © Executive Functions OH LLC
  </span><Contact />
  <nav aria-label="Footer">
    {#each data.nav as link}<a href={link.url}>{link.name}</a>{/each}
  </nav>
</footer>
