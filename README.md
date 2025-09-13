# Energy Auction Platform - Frontend

A production-grade Next.js frontend for the Energy Auction Platform, built with TypeScript, React Query, shadcn/ui, and comprehensive testing infrastructure.

## 🚀 Features

### Core Functionality
- **Auction Management**: Browse, filter, and participate in energy auctions
- **Real-time Bidding**: Live bid updates via WebSocket connections
- **Wallet Integration**: Solana wallet connection and transaction signing
- **Energy Token Management**: Mint, transfer, and redeem energy tokens
- **User Dashboard**: Portfolio management and transaction history
- **Admin Panel**: System administration and analytics

### Technical Features
- **MSW Integration**: Mock Service Worker for API simulation
- **WebSocket Mocking**: Real-time event simulation for development
- **Comprehensive Testing**: Jest, React Testing Library, and Playwright E2E tests
- **Component Documentation**: Storybook for component library
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Mobile-first responsive UI
- **Accessibility**: WCAG compliant components

## 🛠 Tech Stack

- **Framework**: Next.js 13.5.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: React Query (TanStack Query)
- **Animation**: Framer Motion
- **Charts**: Recharts
- **Testing**: Jest + React Testing Library + Playwright
- **Mocking**: MSW (Mock Service Worker)
- **Documentation**: Storybook
- **Icons**: Heroicons

## 📦 Installation

```bash
# Install dependencies
npm install --legacy-peer-deps

# Copy MSW service worker to public directory
cp node_modules/msw/lib/mockServiceWorker.js public/
```

## 🚀 Development

```bash
# Start development server
npm run dev

# Run tests
npm run test
npm run test:watch
npm run test:coverage

# Run E2E tests
npm run test:e2e
npm run test:e2e:ui
npm run test:e2e:headed

# Start Storybook
npm run storybook

# Build for production
npm run build
npm run start
```

## 🏗 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── auctions/          # Auction pages
│   ├── create/            # Create auction page
│   ├── admin/             # Admin dashboard
│   ├── help/              # Help page
│   ├── terms/             # Terms of service
│   ├── not-found.tsx      # Custom 404 page
│   └── error.tsx          # Error boundary
├── components/            # React components
│   ├── ui/                # shadcn/ui base components
│   ├── auction/           # Auction-specific components
│   ├── wallet/            # Wallet integration components
│   └── layout/            # Layout components
├── hooks/                 # Custom React hooks
│   └── api/               # API hooks with React Query
├── lib/                   # Utility libraries
│   ├── api-config.ts      # API configuration
│   └── websocket-client.ts # WebSocket client
├── mocks/                 # MSW mock handlers
│   └── handlers/          # API mock handlers
├── __tests__/             # Jest unit tests
├── e2e/                   # Playwright E2E tests
└── .storybook/            # Storybook configuration
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001

# Feature Flags
NEXT_PUBLIC_USE_MSW=true
NEXT_PUBLIC_USE_MOCK_WS=true

# Wallet Configuration
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
```

### MSW Configuration

MSW is configured to run in development mode by default. To disable:

```env
NEXT_PUBLIC_USE_MSW=false
```

### WebSocket Configuration

WebSocket mocking is enabled by default in development. To use real WebSocket:

```env
NEXT_PUBLIC_USE_MOCK_WS=false
```

## 🧪 Testing

### Unit Tests (Jest + RTL)
```bash
npm run test              # Run all tests
npm run test:watch        # Watch mode
npm run test:coverage     # Coverage report
```

### E2E Tests (Playwright)
```bash
npm run test:e2e          # Run E2E tests
npm run test:e2e:ui       # Interactive UI mode
npm run test:e2e:headed   # Run with browser UI
```

### Component Testing (Storybook)
```bash
npm run storybook         # Start Storybook
npm run build-storybook   # Build static Storybook
```

## 📱 Components

### Core Components
- **AuctionCard**: Auction listing card with timer and bid info
- **AuctionHero**: Detailed auction header with bidding controls
- **Timer**: Countdown timer with animations
- **LiveBidList**: Real-time bid updates
- **BidModal**: Multi-step bid placement modal
- **PriceChart**: Interactive price history chart
- **FilterSidebar**: Auction filtering interface
- **WalletConnectModal**: Wallet selection and connection

### UI Components
- **Button**: Styled button with variants
- **Input**: Form input components
- **Modal**: Accessible modal dialogs
- **Card**: Content containers
- **Badge**: Status indicators
- **Avatar**: User profile images

## 🔌 API Integration

### Mock Development
- MSW handles all API calls in development
- WebSocket events are simulated
- Realistic data and timing

### Production Ready
- Centralized API configuration
- Environment-based endpoint switching
- Error handling and retry logic
- Type-safe API hooks

### Backend Integration Checklist
- [ ] Update `NEXT_PUBLIC_API_BASE_URL` to production API
- [ ] Set `NEXT_PUBLIC_USE_MSW=false`
- [ ] Set `NEXT_PUBLIC_USE_MOCK_WS=false`
- [ ] Configure authentication endpoints
- [ ] Update WebSocket URL
- [ ] Test all API endpoints
- [ ] Verify wallet integration

## 🎨 Styling

### Design System
- **Colors**: Tailwind CSS color palette
- **Typography**: Inter font family
- **Spacing**: Consistent spacing scale
- **Components**: shadcn/ui component library
- **Icons**: Heroicons icon set

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts
- Touch-friendly interactions

## 🔒 Security

### Wallet Security
- Client-side wallet connection only
- Transaction signing verification
- Secure message signing
- User consent for all transactions

### API Security
- CORS configuration
- Request validation
- Error message sanitization
- Rate limiting ready

## 🚀 Deployment

### Build Process
```bash
npm run build
npm run start
```

### Environment Setup
1. Set production environment variables
2. Disable MSW and mock WebSocket
3. Configure API endpoints
4. Test wallet integration
5. Verify all features

### Performance Optimization
- Next.js automatic code splitting
- Image optimization
- Bundle analysis available
- Lazy loading for heavy components

## 📚 Documentation

- **Storybook**: Component documentation and testing
- **TypeScript**: Full type definitions
- **JSDoc**: Function and component documentation
- **README**: Setup and usage instructions

## 🤝 Contributing

1. Follow TypeScript strict mode
2. Write tests for new features
3. Update Storybook stories
4. Follow existing code patterns
5. Test with MSW mocks

## 📄 License

MIT License - see LICENSE file for details.

---

**Status**: ✅ Production Ready
**Last Updated**: 2024-01-13
**Version**: 1.0.0
