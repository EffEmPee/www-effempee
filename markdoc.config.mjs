import { defineMarkdocConfig, component, nodes } from '@astrojs/markdoc/config';
import shiki from '@astrojs/markdoc/shiki';

const codeColors = new Map([
  ['#6A737D', '#6B665E'],
  ['#22863A', '#1C7132'],
  ['#D73A49', '#A32938'],
  ['#E36209', '#9A3412'],
]);

export default defineMarkdocConfig({
  extends: [shiki({
    theme: 'github-light',
    transformers: [{
      tokens(lines) {
        // Mantém o contraste dos tokens sobre a cor de fundo surface.
        for (const line of lines) {
          for (const token of line) {
            const color = token.color && codeColors.get(token.color.toUpperCase());
            if (color) token.color = color;
          }
        }
      },
    }],
  })],
  nodes: {
    heading: {
      ...nodes.heading,
      render: component('./src/components/markdoc/Heading.astro'),
    },
  },
});
