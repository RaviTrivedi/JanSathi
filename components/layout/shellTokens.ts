import type {CSSProperties} from 'react';
import colors from '@/design-system/tokens/colors.json';
import spacing from '@/design-system/tokens/spacing.json';
import radius from '@/design-system/tokens/radius.json';
import typography from '@/design-system/tokens/typography.json';

const vars: Record<string, string | number> = {};
for (const [name, value] of Object.entries(colors)) vars['--shell-' + name] = value;
for (const n of spacing.scale) vars['--s' + n] = n + 'px';
for (const device of ['mobile', 'tablet', 'desktop'] as const) {
  vars['--pad-' + device] = spacing.padding[device] + 'px';
  vars['--gap-' + device] = spacing.sectionGap[device] + 'px';
  vars['--bar-' + device] = spacing.headerHeight[device] + 'px';
}
for (const [key, style] of Object.entries(typography.styles)) {
  for (const device of ['mobile', 'desktop'] as const) {
    vars[`--${key}-${device}`] = style.fontSize[device] / 16 + 'rem';
  }
}
vars['--target'] = spacing.touchTarget + 'px';
vars['--emergency'] = spacing.emergencyButton + 'px';
vars['--content-width'] = spacing.maxContentWidth + 'px';
vars['--control-radius'] = radius.input + 'px';
vars['--card-radius'] = radius.card + 'px';
vars['--heading-leading'] = typography.lineHeights.heading;
export default vars as CSSProperties;
