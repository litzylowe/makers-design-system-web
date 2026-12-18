// Makers web components. Every visual decision reads a Makers CSS custom property,
// so the theme switch (data-theme) works with no extra code here.

const buttonStyles = new CSSStyleSheet();
buttonStyles.replaceSync(`
:host { display: inline-block; }
:host([disabled]) { pointer-events: none; }
button {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--makers-button-gap);
  min-height: var(--makers-button-min-height);
  padding-inline: var(--makers-button-padding-inline);
  border-radius: var(--makers-button-radius);
  font-family: var(--makers-font-family-body);
  font-size: var(--makers-button-font-size);
  font-weight: var(--makers-button-font-weight);
  background: var(--makers-button-primary-background);
  color: var(--makers-button-primary-text);
  cursor: pointer;
  transition: background var(--makers-button-transition);
}
:host([variant="secondary"]) button {
  background: var(--makers-button-secondary-background);
  color: var(--makers-button-secondary-text);
}
button:hover { background: var(--makers-button-primary-background-hover); }
:host([variant="secondary"]) button:hover { background: var(--makers-button-secondary-background-hover); }
button:focus-visible { outline: 3px solid var(--makers-button-focus-ring); outline-offset: 2px; }
button[disabled] { opacity: 0.5; cursor: not-allowed; }
`);

class MakersButton extends HTMLElement {
  static observedAttributes = ['disabled'];
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open', delegatesFocus: true });
    root.adoptedStyleSheets = [buttonStyles];
    root.innerHTML = '<button type="button"><slot></slot></button>';
  }
  attributeChangedCallback() {
    this.shadowRoot.querySelector('button').disabled = this.hasAttribute('disabled');
  }
  connectedCallback() {
    this.attributeChangedCallback();
  }
}

const badgeStyles = new CSSStyleSheet();
badgeStyles.replaceSync(`
:host { display: inline-block; }
span {
  display: inline-block;
  padding: var(--makers-badge-padding-block) var(--makers-badge-padding-inline);
  border-radius: var(--makers-badge-radius);
  font-family: var(--makers-font-family-body);
  font-size: var(--makers-badge-font-size);
  font-weight: var(--makers-badge-font-weight);
  background: var(--makers-badge-primary-background);
  color: var(--makers-badge-primary-text);
  border: 1px solid transparent;
}
:host([variant="secondary"]) span { background: var(--makers-badge-secondary-background); color: var(--makers-badge-secondary-text); }
:host([variant="neutral"]) span {
  background: var(--makers-badge-neutral-background);
  color: var(--makers-badge-neutral-text);
  border-color: var(--makers-badge-neutral-border);
}
`);

class MakersBadge extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.adoptedStyleSheets = [badgeStyles];
    root.innerHTML = '<span><slot></slot></span>';
  }
}

if (!customElements.get('makers-button')) customElements.define('makers-button', MakersButton);
if (!customElements.get('makers-badge')) customElements.define('makers-badge', MakersBadge);
export { MakersButton, MakersBadge };
