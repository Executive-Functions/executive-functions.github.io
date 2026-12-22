<script>
  /** @type {{items:{title:string,url:string,date:string,summary:string,listingOnly:boolean}[]}} */
  let { items } = $props()
</script>

{#each items as item}
  <div class="row">
    <h3>
      {#if item.listingOnly}{item.title}{:else}<a href={item.url}>{item.title} ↗</a>{/if}
    </h3>
    <div>
      {#if item.date}<time>{item.date}</time>{/if}
      <p>{item.summary}</p>
    </div>
  </div>
{/each}

<style>
  .row {
    display: grid;
    grid-template-columns: 1fr 2fr;
    padding: var(--size-8) 0;
    gap: var(--size-4);
    border-top: 1px solid currentColor;
  }
  h3 {
    margin: 0;
    font-size: clamp(28px, 3vw, 54px);
    letter-spacing: -0.04em;
    font-weight: 500;
  }
  p {
    margin: 0;
    max-width: 45ch;
  }
  @media (max-width: 650px) {
    .row {
      display: block;
    }
    h3 {
      margin-bottom: 12px;
    }
  }
</style>
