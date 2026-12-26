import type { ToasterProps } from 'svelte-sonner';
import type { ThemeMode } from '../../../theme';
import type { NotificationPosition } from '../constants';

export type NotificationContainerProps = Omit<
	ToasterProps,
	'position' | 'theme'
> & {
	position?: NotificationPosition;
	theme?: ThemeMode;
};
