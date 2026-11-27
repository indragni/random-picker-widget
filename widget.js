function uniformIndex(length) {
  const word = new Uint32Array(1);
  const limit = 2 ** 32 - (2 ** 32 % length);
  do crypto.getRandomValues(word);
  while (word[0] >= limit);
  return word[0] % length;
}

export class RandomPickerWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: block; max-width: 32rem; font: 1rem system-ui; }
        section { padding: 1rem; color: #201b39; background: #f3f1fd; border: 1px solid #b5add4; border-radius: .8rem; }
        label, textarea, output { display: block; }
        textarea { width: 100%; box-sizing: border-box; padding: .5rem; margin: .5rem 0; font: inherit; resize: vertical; }
        button { padding: .6rem 1rem; background: #365ebd; color: white; border: 0; border-radius: .4rem; font: inherit; }
        output { margin-block-start: 1rem; font-weight: 700; overflow-wrap: anywhere; }
        .credit { margin-top: .5rem; color: #514968; font-size: 13px; line-height: 1.5; overflow-wrap: anywhere; }
        .credit a { color: inherit; text-decoration: underline; }
        :host([no-credit]) .credit { display: none; }
      </style>
      <section aria-label="Random Picker">
        <label for="entries">Choices, one per line</label>
        <textarea id="entries" rows="6"></textarea>
        <button type="button">Pick one</button>
        <output aria-live="polite"></output>
        <div class="credit">Free tool by <a href="https://randompickeronline.com/">randompickeronline.com</a></div>
      </section>`;
    const entries = this.shadowRoot.querySelector('textarea');
    const result = this.shadowRoot.querySelector('output');
    this.shadowRoot.querySelector('button').onclick = () => {
      const choices = entries.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      result.value = choices.length ? choices[uniformIndex(choices.length)] : 'Enter at least one choice.';
    };
  }
}

if (!customElements.get('random-picker-widget')) {
  customElements.define('random-picker-widget', RandomPickerWidget);
}
