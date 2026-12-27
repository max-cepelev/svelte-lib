<script module>
import { defineMeta } from '@storybook/sveltekit';
import { fn } from 'storybook/test';
import { Button } from '../lib/components/Button';
import { Heart } from '@lucide/svelte';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const { Story } = defineMeta({
  title: 'Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    onclick: fn(),
  },
});
</script>

<!-- More on writing stories with args: https://storybook.js.org/docs/writing-stories/args -->
<Story name="Default">Default</Story>

<Story name="Ghost" args={{ variant: 'ghost' }}>Secondary</Story>

<Story name="Large" args={{ size: 'large' }}>Large</Story>

<Story name="Small" args={{ size: 'small' }}>Small</Story>

<Story name="With Icon" args={{ size: 'medium' }}
  ><Heart size={16} />With icon</Story
>
