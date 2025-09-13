import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load home page and display main sections', async ({ page }) => {
    await page.goto('/');
    
    // Check page title
    await expect(page).toHaveTitle(/Energy Auction Platform/);
    
    // Check hero section
    await expect(page.locator('h1')).toContainText('Energy Auction Platform');
    
    // Check navigation
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Auctions' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Create' })).toBeVisible();
    
    // Check main sections are present
    await expect(page.locator('[data-testid="hero-section"]')).toBeVisible();
    await expect(page.locator('[data-testid="features-section"]')).toBeVisible();
    await expect(page.locator('[data-testid="stats-section"]')).toBeVisible();
  });

  test('should navigate to auctions page', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('link', { name: 'Auctions' }).click();
    await expect(page).toHaveURL('/auctions');
    await expect(page.locator('h1')).toContainText('Energy Auctions');
  });

  test('should navigate to create auction page', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('link', { name: 'Create' }).click();
    await expect(page).toHaveURL('/create');
    await expect(page.locator('h1')).toContainText('Create Energy Auction');
  });
});
