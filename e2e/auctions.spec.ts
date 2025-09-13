import { test, expect } from '@playwright/test';

test.describe('Auctions Page', () => {
  test('should load auctions page and display auction grid', async ({ page }) => {
    await page.goto('/auctions');
    
    // Check page title and heading
    await expect(page).toHaveTitle(/Auctions/);
    await expect(page.locator('h1')).toContainText('Energy Auctions');
    
    // Check filter sidebar is present
    await expect(page.locator('[data-testid="filter-sidebar"]')).toBeVisible();
    
    // Check auction grid is present
    await expect(page.locator('[data-testid="auction-grid"]')).toBeVisible();
    
    // Wait for auctions to load (MSW mock data)
    await page.waitForTimeout(1000);
    
    // Check that auction cards are displayed
    const auctionCards = page.locator('[data-testid="auction-card"]');
    await expect(auctionCards.first()).toBeVisible();
  });

  test('should filter auctions by status', async ({ page }) => {
    await page.goto('/auctions');
    
    // Wait for initial load
    await page.waitForTimeout(1000);
    
    // Click on Active filter
    await page.getByRole('button', { name: 'Active' }).click();
    
    // Wait for filter to apply
    await page.waitForTimeout(500);
    
    // Check that filtered results are shown
    const auctionCards = page.locator('[data-testid="auction-card"]');
    await expect(auctionCards.first()).toBeVisible();
  });

  test('should navigate to auction detail page', async ({ page }) => {
    await page.goto('/auctions');
    
    // Wait for auctions to load
    await page.waitForTimeout(1000);
    
    // Click on first auction card
    const firstAuction = page.locator('[data-testid="auction-card"]').first();
    await firstAuction.click();
    
    // Should navigate to auction detail page
    await expect(page).toHaveURL(/\/auctions\/[a-zA-Z0-9-]+/);
    
    // Check auction detail components are present
    await expect(page.locator('[data-testid="auction-hero"]')).toBeVisible();
    await expect(page.locator('[data-testid="price-chart"]')).toBeVisible();
    await expect(page.locator('[data-testid="live-bid-list"]')).toBeVisible();
  });
});
