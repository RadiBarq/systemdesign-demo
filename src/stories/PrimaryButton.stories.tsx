import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';

import { PrimaryButton } from './PrimaryButton';

const meta = {
  title: 'Components/PrimaryButton',
  component: PrimaryButton,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/JvavF1DtzOUOqSmv6QUTML/zeroheight--Community-?node-id=17-63',
    },
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof PrimaryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Type=primary, State=default, Size=large */
export const Large: Story = {
  args: {
    label: 'Action',
    size: 'large',
  },
};

/** Type=primary, State=default, Size=large, Icon=true */
export const WithIcon: Story = {
  args: {
    label: 'Action',
    size: 'large',
    icon: true,
  },
};

/** Type=primary, State=default, Size=medium */
export const Medium: Story = {
  args: {
    label: 'Action',
    size: 'medium',
  },
};

/** Type=primary, State=disabled */
export const Disabled: Story = {
  args: {
    label: 'Action',
    size: 'large',
    disabled: true,
  },
};

/** Type=primary, State=loading */
export const Loading: Story = {
  args: {
    label: 'Action',
    size: 'large',
    loading: true,
  },
};
