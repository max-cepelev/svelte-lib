import type { Preview } from '@storybook/sveltekit';
import '../src/lib/theme.css';
import '../src/lib/reset.css';
import type { ThemeMode } from '../src/lib/theme';
import { theme } from '../src/lib/theme';

const resolveIsDark = (mode: ThemeMode) => {
	if (mode === 'dark') {
		return true;
	}
	if (mode === 'light') {
		return false;
	}
	return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
};

const applyTheme = (mode: ThemeMode) => {
	const root = document.documentElement;
	root.classList.remove('light', 'dark');

	if (mode === 'system') {
		root.removeAttribute('data-theme');
	} else {
		root.classList.add(mode);
		root.setAttribute('data-theme', mode);
	}

	const isDark = resolveIsDark(mode);
	root.style.backgroundColor = theme.colors.background.paper;
	root.style.color = theme.colors.text.primary;
	root.dataset.sbTheme = isDark ? 'dark' : 'light';
};

const preview: Preview = {
	globalTypes: {
		theme: {
			description: 'Global theme for components',
			toolbar: {
				title: 'Theme',
				icon: 'mirror',
				items: [
					{ value: 'light', icon: 'sun', title: 'Light' },
					{ value: 'dark', icon: 'moon', title: 'Dark' },
					{ value: 'system', icon: 'mirror', title: 'System' },
				],
				dynamicTitle: true,
			},
		},
	},
	initialGlobals: {
		theme: 'light',
	},
	decorators: [
		(Story, { globals }) => {
			if (typeof document !== 'undefined') {
				const selectedTheme = (globals.theme ?? 'light') as ThemeMode;
				applyTheme(selectedTheme);
			}
			return Story();
		},
	],
	parameters: {
		backgrounds: {
			options: {
				light: { name: 'Light', value: 'oklch(1 0 0)' },
				dark: { name: 'Dark', value: 'oklch(0.15 0.01 265)' },
			},
		},
		docs: {
			canvas: {
				style: {
					backgroundColor: theme.colors.background.paper,
					color: theme.colors.text.primary,
				},
			},
		},
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
};

export default preview;
