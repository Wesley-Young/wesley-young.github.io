import { useMDXComponents as getThemeComponents } from 'nextra-theme-blog';

import { DateFormatter } from './app/format-date';

// Get the default MDX components
const themeComponents = getThemeComponents({
  DateFormatter,
});

// Merge components
export function useMDXComponents(components) {
  return {
    ...themeComponents,
    ...components,
  };
}
