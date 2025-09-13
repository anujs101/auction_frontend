import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import CreateAuctionPage from '@/app/create/page'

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

describe('Create Auction Page', () => {
  it('renders without crashing', () => {
    renderWithProviders(<CreateAuctionPage />)
    expect(screen.getByText('Create Energy Auction')).toBeInTheDocument()
  })

  it('displays form sections', () => {
    renderWithProviders(<CreateAuctionPage />)
    
    expect(screen.getByText('Auction Details')).toBeInTheDocument()
    expect(screen.getByText('Energy Token Minting')).toBeInTheDocument()
  })

  it('has required form fields', () => {
    renderWithProviders(<CreateAuctionPage />)
    
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/energy type/i)).toBeInTheDocument()
  })

  it('shows navigation buttons', () => {
    renderWithProviders(<CreateAuctionPage />)
    
    expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /previous/i })).toBeInTheDocument()
  })
})
