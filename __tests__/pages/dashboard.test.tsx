import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import DashboardPage from '@/app/dashboard/page'

// Mock the dashboard components
jest.mock('@/components/dashboard/BalanceCards', () => {
  return function MockBalanceCards() {
    return <div data-testid="balance-cards">Balance Cards</div>
  }
})

jest.mock('@/components/dashboard/QuickActions', () => {
  return function MockQuickActions() {
    return <div data-testid="quick-actions">Quick Actions</div>
  }
})

jest.mock('@/components/dashboard/MyBidsSection', () => {
  return function MockMyBidsSection() {
    return <div data-testid="my-bids-section">My Bids Section</div>
  }
})

jest.mock('@/components/dashboard/ActivityFeed', () => {
  return function MockActivityFeed() {
    return <div data-testid="activity-feed">Activity Feed</div>
  }
})

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

const renderWithProviders = (ui: React.ReactElement) => {
  const testQueryClient = createTestQueryClient()
  return render(
    <QueryClientProvider client={testQueryClient}>
      {ui}
    </QueryClientProvider>
  )
}

describe('Dashboard Page', () => {
  it('renders without crashing', () => {
    renderWithProviders(<DashboardPage />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('displays main content', () => {
    renderWithProviders(<DashboardPage />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('has proper layout structure', () => {
    const { container } = renderWithProviders(<DashboardPage />)
    expect(container.querySelector('.grid')).toBeInTheDocument()
  })
})
