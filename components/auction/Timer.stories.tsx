import type { Meta, StoryObj } from '@storybook/react';
import { Timer } from './Timer';

const meta: Meta<typeof Timer> = {
  title: 'Auction/Timer',
  component: Timer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const DaysLeft: Story = {
  args: {
    endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
  },
};

export const HoursLeft: Story = {
  args: {
    endTime: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours
  },
};

export const MinutesLeft: Story = {
  args: {
    endTime: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
  },
};

export const SecondsLeft: Story = {
  args: {
    endTime: new Date(Date.now() + 45 * 1000), // 45 seconds
  },
};

export const Expired: Story = {
  args: {
    endTime: new Date(Date.now() - 60 * 1000), // 1 minute ago
  },
};
