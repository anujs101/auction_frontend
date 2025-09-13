import { test, expect } from '@playwright/test';

test.describe('Wallet Connection', () => {
  test('should open wallet connect modal', async ({ page }) => {
    await page.goto('/');
    
    // Click connect wallet button
    await page.getByRole('button', { name: 'Connect Wallet' }).click();
    
    // Check wallet modal is visible
    await expect(page.locator('[data-testid="wallet-connect-modal"]')).toBeVisible();
    
    // Check wallet options are present
    await expect(page.getByText('Phantom')).toBeVisible();
    await expect(page.getByText('Solflare')).toBeVisible();
    await expect(page.getByText('Backpack')).toBeVisible();
  });

  test('should close wallet modal', async ({ page }) => {
    await page.goto('/');
    
    // Open wallet modal
    await page.getByRole('button', { name: 'Connect Wallet' }).click();
    await expect(page.locator('[data-testid="wallet-connect-modal"]')).toBeVisible();
    
    // Close modal by clicking close button
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.locator('[data-testid="wallet-connect-modal"]')).not.toBeVisible();
  });

  test('should show wallet selection in auction pages', async ({ page }) => {
    await page.goto('/auctions');
    
    // Wait for page to load
    await page.waitForTimeout(1000);
    
    // Navigate to an auction detail page
    const firstAuction = page.locator('[data-testid="auction-card"]').first();
    await firstAuction.click();
    
    // Try to place a bid (should trigger wallet connection)
    await page.getByRole('button', { name: 'Place Bid' }).click();
    
    // Should show wallet connect modal or bid modal
    const walletModal = page.locator('[data-testid="wallet-connect-modal"]');
    const bidModal = page.locator('[data-testid="bid-modal"]');
    
    // Either wallet modal or bid modal should be visible
    await expect(walletModal.or(bidModal)).toBeVisible();
  });
});
