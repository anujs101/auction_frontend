import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Home from '@/app/page'

// Mock the components that use external APIs
jest.mock('@/components/home/HeroSection', () => {
  return function MockHeroSection() {
    return <div data-testid="hero-section">Hero Section</div>
  }
})

jest.mock('@/components/home/StatsOverview', () => {
  return function MockStatsOverview() {
    return <div data-testid="stats-overview">Stats Overview</div>
  }
})

jest.mock('@/components/home/RecentAuctions', () => {
  return function MockRecentAuctions() {
    return <div data-testid="recent-auctions">Recent Auctions</div>
  }
})

jest.mock('@/components/home/FeaturedSections', () => {
  return function MockFeaturedSections() {
    return <div data-testid="featured-sections">Featured Sections</div>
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

describe('Home Page', () => {
  it('renders without crashing', () => {
    renderWithProviders(<Home />)
    expect(screen.getByTestId('hero-section')).toBeInTheDocument()
  })

  it('displays main sections', () => {
    renderWithProviders(<Home />)
    
    expect(screen.getByTestId('hero-section')).toBeInTheDocument()
    expect(screen.getByTestId('stats-overview')).toBeInTheDocument()
    expect(screen.getByTestId('recent-auctions')).toBeInTheDocument()
    expect(screen.getByTestId('featured-sections')).toBeInTheDocument()
  })

  it('has proper layout structure', () => {
    const { container } = renderWithProviders(<Home />)
    expect(container.firstChild).toHaveClass('min-h-screen')
  })
})
