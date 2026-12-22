<script>
  import { onMount, tick } from 'svelte'
  import { afterNavigate } from '$app/navigation'
  import Wordmark from './Wordmark.svelte'
  import Plane from './Plane.svelte'
  /** @type {{home:boolean,path:string,nav:{name:string,url:string}[],major:{title:string,url:string}[]}} */
  let { home, path, nav, major } = $props()
  /** @type {HTMLElement} */ let header
  /** @type {HTMLDialogElement} */ let dialog
  /** @type {HTMLButtonElement} */ let button
  function scroll() {
    if (!header) return
    if (innerWidth < 900 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      header.removeAttribute('data-done')
      header.style.removeProperty('--scroll')
      return
    }
    const distance = window.innerWidth * 0.283 - 68
    const p = home ? Math.min(1, Math.max(0, window.scrollY / distance)) : 1
    header.style.setProperty('--scroll', String(p))
    header.toggleAttribute('data-done', p >= 0.78)
  }
  onMount(() => {
    header.dataset.enhanced = ''
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    function update() {
      scroll()
    }
    media.addEventListener('change', update)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      media.removeEventListener('change', update)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  })
  afterNavigate(async () => {
    dialog.close()
    await tick()
    scroll()
    requestAnimationFrame(scroll)
  })
</script>

<header bind:this={header} class={{ home }}>
  <div class="surface"><Plane /></div>
  <a href="/" aria-label="Executive ƒ(x)nctions home" class="logo">
    {#if home}<span class="full"><Wordmark /></span>{/if}
    <span class="mini"><Wordmark compact /></span>
  </a>
  <nav aria-label="Main">
    {#each nav as link}<a
        aria-current={path.startsWith(link.url) ? 'page' : undefined}
        href={link.url}
      >
        {link.name}
      </a>{/each}
  </nav>
  <button
    class="toggle"
    aria-label="Open navigation"
    aria-haspopup="dialog"
    bind:this={button}
    onclick={() => dialog.showModal()}
  >
    <svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true">
      <path d="M0 2H26M0 10H26M0 18H26" stroke="currentColor" stroke-width="2" />
    </svg>
  </button>
  <dialog
    bind:this={dialog}
    aria-label="Navigation"
    onclose={() => button.focus({ preventScroll: true })}
    closedby="any"
  >
    <button aria-label="Close navigation" onclick={() => dialog.close()}>×</button>
    <a href="/">Home</a>
    {#each nav as link}<a href={link.url}>{link.name}</a>
      {#if link.name === 'Projects'}{#each major as item}<a class="sub" href={item.url}>
            {item.title}
          </a>{/each}{/if}
    {/each}
  </dialog>
</header>

<style>
  header {
    --p: 1;
    --flat: 28.3vw;
    --start: 13vw;
    --end: 58vw;
    --drop: 6.34vw;
    --rise: 20.48vw;
    position: fixed;
    inset: 0 0 auto;
    height: 84px;
    background: var(--slate);
    color: var(--ice);
    z-index: 5;
    pointer-events: none;
  }
  .home {
    --p: var(--scroll, 0);
  }
  @media (min-width: 900px) {
    .home:not(:global([data-enhanced])) {
      position: absolute;
    }
  }
  .surface {
    position: absolute;
    inset: 0 0 auto;
    height: 35vw;
    transform: translate(calc(-1 * var(--p) * (58vw - 245px)), calc(var(--p) * (68px - 28.3vw)));
    overflow: hidden;
  }
  a,
  button,
  dialog {
    pointer-events: auto;
  }
  a {
    text-decoration: none;
    color: inherit;
  }
  .logo {
    position: absolute;
    top: 0;
    left: 0;
    pointer-events: none;
  }
  .logo:focus-visible span {
    outline: 3px solid currentColor;
    outline-offset: 4px;
  }
  .full,
  .mini {
    position: absolute;
    white-space: nowrap;
    pointer-events: auto;
  }
  .full {
    top: 3.2vw;
    left: 6vw;
    font-size: 9.35vw;
    transform-origin: top left;
    transform: translate(calc(-3vw * var(--p)), calc(-2vw * var(--p)))
      scale(calc(1 - 0.76 * var(--p)));
    opacity: clamp(0, 1.55 - var(--p) * 2, 1);
    visibility: var(--visible, visible);
  }
  :global(:global([data-done])) .full {
    display: none;
  }
  .home:not(:global([data-done])) .mini {
    pointer-events: none;
  }
  .mini {
    font-size: 32px;
    left: 40px;
    top: 14px;
    opacity: clamp(0, var(--p) * 3 - 2, 1);
  }
  nav {
    position: absolute;
    right: 6vw;
    display: flex;
    gap: clamp(22px, 3vw, 56px);
    top: calc(27vw * (1 - var(--p)) + 25px * var(--p));
    font-size: clamp(17px, 1.45vw, 25px);
    font-weight: 500;
  }
  nav a {
    padding: 8px 0;
    border-bottom: 2px solid transparent;
  }
  nav a:hover,
  nav a[aria-current] {
    border-color: var(--blue);
  }
  button {
    background: var(--slate);
    color: var(--ice);
    border: 0;
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    font-size: 34px;
    cursor: pointer;
  }
  .toggle {
    display: none;
  }
  dialog {
    background: var(--slate);
    color: var(--ice);
    border: none;
    padding: 24px;
    width: min(90vw, 420px);
  }
  dialog::backdrop {
    background: #102024ac;
  }
  dialog a {
    display: block;
    padding: 14px;
    font-size: 22px;
  }
  dialog button {
    float: right;
  }
  dialog .sub {
    padding-left: 36px;
    font-size: 18px;
  }
  @media (max-width: 899px) {
    header {
      position: relative;
      height: 84px;
      --flat: 72px;
      --start: 0px;
      --end: 55vw;
      --drop: 0px;
      --rise: 22vw;
    }
    .surface {
      transform: none;
      height: 100%;
    }
    .home {
      height: 55vw;
      --flat: 45vw;
      --start: 20vw;
      --end: 62vw;
      --drop: 9.76vw;
      --rise: 18.54vw;
    }
    .full {
      opacity: 1;
      transform: none;
      top: 7vw;
      font-size: 13vw;
    }
    .mini {
      left: 6vw;
      font-size: 28px;
      top: 18px;
    }
    .home .mini,
    nav {
      display: none;
    }
    .toggle {
      display: none;
    }
    :global([data-enhanced]) .toggle {
      display: grid;
      position: fixed;
      top: calc(14px + env(safe-area-inset-top));
      right: calc(4vw + env(safe-area-inset-right));
      border: 1px solid #dde8e855;
    }
  }
  @media (min-width: 900px) and (prefers-reduced-motion: reduce) {
    .home {
      position: absolute;
      --p: 0;
    }
  }
</style>
