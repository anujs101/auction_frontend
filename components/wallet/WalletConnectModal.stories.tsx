import type { Meta, StoryObj } from '@storybook/react';
import { WalletConnectModal } from './WalletConnectModal';

const meta: Meta<typeof WalletConnectModal> = {
  title: 'Wallet/WalletConnectModal',
  component: WalletConnectModal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
  },
};

export const Connecting: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: 'Modal state when connecting to a wallet',
      },
    },
  },
};

export const Error: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: 'Modal state when wallet connection fails',
      },
    },
  },
};
