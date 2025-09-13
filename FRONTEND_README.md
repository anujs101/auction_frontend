# Energy Auction dApp - Frontend

A complete Next.js frontend for a Solana-based energy auction platform where sellers mint energy tokens, commit supply to auctions, and buyers place bids using USDC.

## 🚀 Features

- **Modern UI/UX**: Production-ready design with Tailwind CSS and shadcn/ui
- **Real-time Updates**: Mock WebSocket integration for live auction updates
- **Responsive Design**: Mobile-first design with Apple-level aesthetics  
- **Complete User Flows**: From wallet connection to bid placement
- **Comprehensive Components**: Reusable components with Storybook documentation
- **Type Safety**: Full TypeScript implementation
- **Mock Backend**: MSW (Mock Service Worker) for realistic API responses
- **Accessibility**: WCAG 2.1 AA compliant with proper ARIA labels

## 🎨 Design System

### Color Palette
- **Primary (#2C3930)**: Header background, primary buttons, navigation
- **Secondary (#3F4F44)**: Card headings, subtle surfaces, borders  
- **Accent (#A27B5C)**: CTAs, bid highlights, active states, important actions
- **Neutral (#DCD7C9)**: Page background, secondary surfaces, disabled states

### Components
- Production-ready auction cards with hover animations
- Timer component with accessibility support
- Modal system with step-by-step flows
- Responsive navigation with wallet integration
- Form components with real-time validation

## 🛠 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Basic understanding of Next.js and React

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run Jest tests
npm run storybook    # Start Storybook
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Landing page
│   ├── auctions/           # Auction pages
│   ├── dashboard/          # Dashboard pages
│   └── providers.tsx       # React Query + MSW providers
├── components/             # React components
│   ├── ui/                 # shadcn/ui components
│   ├── auction/            # Auction-specific components
│   ├── layout/             # Layout components
│   ├── home/               # Homepage components
│   └── wallet/             # Wallet components
├── hooks/                  # Custom React hooks
│   ├── api/                # API hooks (with MSW mocks)
│   ├── realtime/           # WebSocket hooks
│   └── ui/                 # UI state hooks
├── lib/                    # Utilities and configuration
├── mocks/                  # MSW handlers and fixtures
│   ├── handlers/           # API endpoint mocks
│   └── fixtures/           # Mock data
├── types/                  # TypeScript type definitions
└── public/                 # Static assets
```

## 🔗 Mock APIs & Data

The frontend includes comprehensive MSW (Mock Service Worker) integration:

### API Endpoints (Mocked)
- `GET /api/auctions` - List auctions with filters
- `GET /api/auctions/:id` - Get auction details  
- `POST /api/auctions/:id/bid` - Place bid (simulated)
- `POST /api/transactions/prepare` - Prepare transaction
- `POST /api/transactions/submit` - Submit transaction
- `GET /api/user/profile` - User profile
- `GET /api/user/portfolio` - Portfolio data

### WebSocket Events (Simulated)
- `bid:new` - New bid placed
- `auction:updated` - Auction data changed  
- `tx:confirmed` - Transaction confirmed

## 🔌 Integration Points (TODO Markers)

The following areas require local AI integration with real backend/blockchain:

### 1. Wallet Integration
```typescript
// TODO: LOCAL_AI_WIRING: Install @solana/wallet-adapter-react
// TODO: LOCAL_AI_WIRING: Configure wallet providers (Phantom, Solflare, etc.)
// TODO: LOCAL_AI_WIRING: Implement actual wallet connection logic
// TODO: LOCAL_AI_WIRING: Add wallet balance queries and transaction signing
```

### 2. API Integration  
```typescript
// TODO: LOCAL_AI_WIRING: Replace MSW handlers with real API calls
// TODO: LOCAL_AI_WIRING: Configure API client with authentication
// TODO: LOCAL_AI_WIRING: Implement error handling for network failures
// TODO: LOCAL_AI_WIRING: Add retry logic for failed requests
```

### 3. Transaction Flow
```typescript
// TODO: LOCAL_AI_WIRING: Implement POST /api/transactions/prepare calls
// TODO: LOCAL_AI_WIRING: Add wallet signing prompts for prepared transactions  
// TODO: LOCAL_AI_WIRING: Submit signed transactions via POST /api/transactions/submit
// TODO: LOCAL_AI_WIRING: Monitor transaction status via WebSocket events
```

### 4. WebSocket Integration
```typescript
// TODO: LOCAL_AI_WIRING: Connect to real WebSocket server
// TODO: LOCAL_AI_WIRING: Implement authentication for WebSocket connection
// TODO: LOCAL_AI_WIRING: Add reconnection logic with exponential backoff
// TODO: LOCAL_AI_WIRING: Handle real-time event processing and UI updates
```

### 5. Environment Configuration
```typescript
// TODO: LOCAL_AI_WIRING: Set up environment variables
// TODO: LOCAL_AI_WIRING: Configure Solana network endpoints  
// TODO: LOCAL_AI_WIRING: Add proper error boundaries
// TODO: LOCAL_AI_WIRING: Set up logging and monitoring
```

## 🌐 Environment Variables

Create `.env.local` file:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_WS_URL=ws://localhost:3000

# Solana Configuration  
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com

# Optional: Analytics & Monitoring
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

## 🧪 Testing

### Unit Tests (Jest + RTL)
```bash
npm run test                # Run all tests
npm run test:watch         # Run tests in watch mode  
npm run test:coverage      # Generate coverage report
```

### E2E Tests (Playwright)
```bash
npm run test:e2e           # Run E2E tests
npm run test:e2e:ui        # Run E2E tests with UI
```

### Component Tests (Storybook)
```bash
npm run storybook          # Start Storybook server
npm run build-storybook    # Build Storybook for deployment
```

## 📱 Component Library (Storybook)

Access interactive component documentation:
- **Development**: `npm run storybook` → http://localhost:6006
- **Stories**: All components have comprehensive Storybook stories
- **Controls**: Interactive props testing
- **Documentation**: Usage examples and guidelines

### Key Component Stories
- `AuctionCard` - Different variants and states
- `BidModal` - Complete bidding flow
- `Timer` - Countdown with various time ranges
- `WalletConnectModal` - Wallet selection interface

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard  
3. Deploy automatically on push to main branch

### Build Configuration
```bash
npm run build              # Build optimized production bundle
npm run start              # Start production server locally
```

### Production Checklist
- [ ] Environment variables configured
- [ ] API endpoints updated for production
- [ ] Error monitoring setup
- [ ] Analytics configured
- [ ] Performance monitoring enabled

## 🔧 Development Guidelines

### Code Standards
- **TypeScript**: Strict mode enabled
- **ESLint**: Next.js recommended config
- **Prettier**: Consistent code formatting
- **Accessibility**: WCAG 2.1 AA compliance

### Component Guidelines
- Use shadcn/ui components as base
- Implement proper TypeScript interfaces
- Add Storybook stories for all components
- Include accessibility features (ARIA labels, keyboard navigation)
- Follow responsive design patterns

### Performance Best Practices
- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- React Query for efficient data fetching
- Memoization for expensive computations

## 🤝 Contributing

1. Follow the established code patterns
2. Add TypeScript interfaces for new features
3. Include Storybook stories for new components
4. Update tests for any changes
5. Ensure accessibility compliance

## 📞 Support

For questions about integration or development:

1. **Check TODO markers** in the codebase for integration points
2. **Review mock handlers** in `src/mocks/` for API contracts
3. **Test components** in Storybook for UI behavior
4. **Run tests** to ensure functionality

## 🎯 Next Steps for Local AI

1. **Install wallet adapters**: Replace mock wallet with real Solana wallet integration
2. **Connect to backend**: Replace MSW handlers with actual API calls
3. **Implement signing**: Add transaction preparation and wallet signing flows
4. **Setup WebSocket**: Connect to real-time backend for live updates
5. **Add monitoring**: Implement error tracking and performance monitoring

The frontend is fully functional with mock data and ready for seamless integration with your backend services.