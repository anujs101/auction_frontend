import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AuctionsPage from '@/app/auctions/page'

// Mock the components
jest.mock('@/components/auction/AuctionGrid', () => {
  return function MockAuctionGrid() {
    return <div data-testid="auction-grid">Auction Grid</div>
  }
})

jest.mock('@/components/auction/FilterSidebar', () => {
  return function MockFilterSidebar() {
    return <div data-testid="filter-sidebar">Filter Sidebar</div>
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

describe('Auctions Page', () => {
  it('renders without crashing', () => {
    renderWithProviders(<AuctionsPage />)
    expect(screen.getByText('Energy Auctions')).toBeInTheDocument()
  })

  it('displays main content', () => {
    renderWithProviders(<AuctionsPage />)
    expect(screen.getByText('Energy Auctions')).toBeInTheDocument()
  })

  it('has proper layout structure', () => {
    const { container } = renderWithProviders(<AuctionsPage />)
    expect(container.querySelector('.grid')).toBeInTheDocument()
  })
})
