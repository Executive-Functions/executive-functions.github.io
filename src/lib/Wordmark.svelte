<script>
  let { compact = false } = $props()
</script>

<span class={['mark', { compact }]}>
  {compact ? 'Exec.' : 'Executive '}<span>ƒ<small>(x)</small>{compact ? 's' : 'nctions'}</span>
</span>

<style>
  .mark {
    display: inline-block;
    font-family: var(--mark-face);
    font-style: var(--mark-style);
    font-weight: 600;
    letter-spacing: -0.048em;
    line-height: 1.08;
  }
  .mark:not(.compact) > span {
    display: block;
    margin-left: 0.85em;
  }
  small {
    font-size: 0.84em;
    letter-spacing: -0.055em;
  }
</style>
