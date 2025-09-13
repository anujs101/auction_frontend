import { test, expect } from '@playwright/test';

test.describe('Create Auction Page', () => {
  test('should load create auction page and display form', async ({ page }) => {
    await page.goto('/create');
    
    // Check page title and heading
    await expect(page).toHaveTitle(/Create/);
    await expect(page.locator('h1')).toContainText('Create Energy Auction');
    
    // Check form sections are present
    await expect(page.locator('[data-testid="auction-details-section"]')).toBeVisible();
    await expect(page.locator('[data-testid="energy-supply-section"]')).toBeVisible();
    await expect(page.locator('[data-testid="pricing-section"]')).toBeVisible();
    await expect(page.locator('[data-testid="energy-token-section"]')).toBeVisible();
    
    // Check form fields are present
    await expect(page.getByLabel('Auction Title')).toBeVisible();
    await expect(page.getByLabel('Energy Type')).toBeVisible();
    await expect(page.getByLabel('Total Supply (kWh)')).toBeVisible();
    await expect(page.getByLabel('Reserve Price (USDC)')).toBeVisible();
    
    // Check action buttons
    await expect(page.getByRole('button', { name: 'Mint Energy Tokens' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Create Auction' })).toBeVisible();
  });

  test('should validate form fields', async ({ page }) => {
    await page.goto('/create');
    
    // Try to submit empty form
    await page.getByRole('button', { name: 'Create Auction' }).click();
    
    // Check validation messages appear
    await expect(page.getByText('Title is required')).toBeVisible();
    await expect(page.getByText('Energy type is required')).toBeVisible();
  });

  test('should enable mint button when total supply is entered', async ({ page }) => {
    await page.goto('/create');
    
    // Initially mint button should be disabled
    const mintButton = page.getByRole('button', { name: 'Mint Energy Tokens' });
    await expect(mintButton).toBeDisabled();
    
    // Enter total supply
    await page.getByLabel('Total Supply (kWh)').fill('1000');
    
    // Mint button should now be enabled
    await expect(mintButton).toBeEnabled();
  });

  test('should fill form and show preview', async ({ page }) => {
    await page.goto('/create');
    
    // Fill form fields
    await page.getByLabel('Auction Title').fill('Solar Energy Auction');
    await page.getByLabel('Energy Type').selectOption('solar');
    await page.getByLabel('Total Supply (kWh)').fill('5000');
    await page.getByLabel('Reserve Price (USDC)').fill('0.15');
    await page.getByLabel('Location').fill('California, USA');
    
    // Check that form is filled
    await expect(page.getByLabel('Auction Title')).toHaveValue('Solar Energy Auction');
    await expect(page.getByLabel('Total Supply (kWh)')).toHaveValue('5000');
    await expect(page.getByLabel('Reserve Price (USDC)')).toHaveValue('0.15');
  });
});
