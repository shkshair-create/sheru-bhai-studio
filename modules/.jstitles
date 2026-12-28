class SheruStoryCard extends HTMLElement {
  static observedAttributes = ['ending', 'story'];
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const root = this.shadowRoot || this.attachShadow({mode: 'open'});
    root.innerHTML = `<style>
      :host{display:block;margin-block:12px;container-type:inline-size}
      section{box-sizing:border-box;min-height:190px;aspect-ratio:16/9;display:grid;place-content:center;text-align:center;padding:20px;border:1px solid #755ad0;border-radius:12px;color:#f8f6ff;background:radial-gradient(ellipse at 50% 80%,#26124d,#080815 76%);font:600 1rem system-ui;overflow-wrap:anywhere}
      small{color:#ff9ee5;letter-spacing:.24em;font-size:.66rem}
      strong{display:block;margin:.14em 0;color:#cbfbff;text-shadow:0 0 14px #28c6ef;font-size:clamp(1.5rem,9cqi,6rem);line-height:1.05;letter-spacing:.04em}
      p{margin:.45em 0 0;font-size:clamp(.8rem,3cqi,2rem)}
    </style><section><small></small><strong></strong><p></p></section>`;
    const ending = this.hasAttribute('ending');
    root.querySelector('small').textContent = ending ? 'STORY COMPLETE' : 'SHERU BHAI STUDIO PRESENTS';
    root.querySelector('strong').textContent = 'SHERU BHAI';
    root.querySelector('p').textContent = ending ? 'Phir milenge, agli kahani mein.' : (this.getAttribute('story') || 'Dastaan');
  }
}
if (!customElements.get('sheru-story-card')) customElements.define('sheru-story-card', SheruStoryCard);
