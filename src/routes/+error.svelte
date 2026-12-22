<script>
  import { page } from '$app/state'
</script>

<svelte:head><title>Page unavailable</title></svelte:head>
<article>
  <h1>{page.status}</h1>
  <p>This page is unavailable. <a href="/">Return home</a></p>
</article>
