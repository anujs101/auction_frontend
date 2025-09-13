// Aggregate all MSW handlers
import { auctionHandlers } from './auctions';
import { userHandlers } from './users';
import { transactionHandlers } from './transactions';
import { websocketHandlers } from './websocket';
import { adminHandlers } from './admin';

export const handlers = [
  ...auctionHandlers,
  ...userHandlers, 
  ...transactionHandlers,
  ...websocketHandlers,
  ...adminHandlers
];