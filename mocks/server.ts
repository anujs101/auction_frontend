// Mock Service Worker setup for Node.js (SSR)
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);