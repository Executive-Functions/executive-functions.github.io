<section class="purpose">
  <div>
    <h2>Mission</h2>
    <p>Create software that reduces the burden on executive functioning.</p>
  </div>
  <div>
    <h2>Vision</h2>
    <p>A world in which everyone is empowered to be the CEO of their own life.</p>
  </div>
</section>

<style>
  .purpose {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6vw;
  }
  p {
    max-width: 30ch;
    font-size: clamp(22px, 2.25vw, 40px);
    font-weight: 300;
  }
  @media (max-width: 650px) {
    .purpose {
      grid-template-columns: 1fr;
    }
  }
</style>
