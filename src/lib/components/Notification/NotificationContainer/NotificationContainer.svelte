<script lang="ts">
import {
  CircleCheckIcon,
  InfoIcon,
  OctagonAlertIcon,
  TriangleAlertIcon,
} from '@lucide/svelte';
import { Toaster } from 'svelte-sonner';
import type { ThemeMode } from '../../../theme';
import { NOTIFICATION_POSITIONS } from '../constants';
import type { NotificationContainerProps } from './types';

function resolveDocumentTheme(root: HTMLElement): ThemeMode {
  if (root.classList.contains('dark') || root.dataset.theme === 'dark') {
    return 'dark';
  }
  if (root.classList.contains('light') || root.dataset.theme === 'light') {
    return 'light';
  }
  return 'system';
}

let {
  position = 'bottomRight',
  theme,
  ...restProps
}: NotificationContainerProps = $props();

let documentTheme = $state<ThemeMode>('system');

$effect(() => {
  if (theme !== undefined) return;

  const root = document.documentElement;
  const updateTheme = () => {
    documentTheme = resolveDocumentTheme(root);
  };

  updateTheme();
  const observer = new MutationObserver(updateTheme);
  observer.observe(root, { attributeFilter: ['class', 'data-theme'] });
  return () => observer.disconnect();
});
</script>

{#snippet errorIcon()}
  <span class="icon error"><OctagonAlertIcon size={20} /></span>
{/snippet}
{#snippet successIcon()}
  <span class="icon success"><CircleCheckIcon size={20} /></span>
{/snippet}
{#snippet warningIcon()}
  <span class="icon warning"><TriangleAlertIcon size={20} /></span>
{/snippet}
{#snippet infoIcon()}
  <span class="icon info"><InfoIcon size={20} /></span>
{/snippet}

<Toaster
  duration={3000}
  {errorIcon}
  {successIcon}
  {warningIcon}
  {infoIcon}
  position={NOTIFICATION_POSITIONS[position]}
  theme={theme ?? documentTheme}
  {...restProps}
/>

<style>
@layer max-ts-svelte-components {
  .icon {
    display: inline-flex;
  }
  .error {
    color: var(--colors-error);
  }
  .success {
    color: var(--colors-success);
  }
  .warning {
    color: var(--colors-warning);
  }
  .info {
    color: var(--colors-info);
  }
}
</style>
