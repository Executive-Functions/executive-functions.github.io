<div aria-hidden="true"></div>

<style>
  div {
    position: absolute;
    inset: 0;
    background: var(--plane, var(--violet));
    clip-path: polygon(
      0 0,
      100% 0,
      100% calc(var(--flat) - var(--rise)),
      var(--end) var(--flat),
      var(--start) var(--flat),
      0 calc(var(--flat) + var(--drop))
    );
    transition: background 0.25s;
  }
</style>
