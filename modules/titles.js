class SheruStoryCard extends HTMLElement {
  static observedAttributes = ['ending', 'story'];
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const root = this.shadowRoot || this.attachShadow({mode: 'open'});
    const ending = this.hasAttribute('ending');
    root.innerHTML = `<style>
      :host{display:block;container-type:inline-size}
      section{box-sizing:border-box;min-height:155px;aspect-ratio:2.35;position:relative;isolation:isolate;overflow:hidden;display:grid;place-content:center;text-align:center;padding:16px;background:#39342b;color:#f0e4ce;overflow-wrap:anywhere}
      section.end{background:#191816}
      svg{position:absolute;inset:0;width:100%;height:100%;z-index:-2;opacity:.52}
      .end svg{opacity:.22}
      section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 20% 0%,#c0a27922,#15120fa1 85%);z-index:-1}
      small{font:clamp(9px,2cqi,15px) Georgia,serif;letter-spacing:.24em}
      strong{font:clamp(23px,7.5cqi,94px)/1.12 Georgia,serif;letter-spacing:.045em;text-shadow:0 2px #211d16}
      p{margin:6px 0 0;font:italic clamp(14px,3cqi,25px) Georgia,serif}
    </style><section class="${ending ? 'end' : 'opening'}"><svg aria-hidden="true"><filter id="stone" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".035 .09" numOctaves="4" seed="13"/><feDiffuseLighting surfaceScale="2" lighting-color="#b39c77"><feDistantLight azimuth="225" elevation="35"/></feDiffuseLighting></filter><rect width="100%" height="100%" filter="url(#stone)"/></svg><small></small><strong></strong><p></p></section>`;
    root.querySelector('small').textContent = ending ? 'SHERU BHAI STUDIO' : 'SHERU BHAI STUDIO PRESENTS';
    root.querySelector('strong').textContent = ending ? 'Phir Milenge' : 'SHERU BHAI';
    root.querySelector('p').textContent = ending ? 'Agli kahani mein.' : (this.getAttribute('story') || 'Dastaan');
  }
}
if (!customElements.get('sheru-story-card')) customElements.define('sheru-story-card', SheruStoryCard);
