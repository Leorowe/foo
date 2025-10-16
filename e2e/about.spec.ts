import { test, expect } from '@playwright/test'

test.describe('About Page', () => {
  test('should load and display about page content', async ({ page }) => {
    // Navigate to the about page
    await page.goto('/about')

    // Check that the page title is visible
    await expect(page.locator('h1')).toContainText('关于我们')

    // Check that the mission section is visible
    await expect(page.locator('h2').filter({ hasText: '我们的使命' })).toBeVisible()

    // Check that the mission description is present
    await expect(page.getByText('TravelSite 致力于为每一位旅行爱好者提供最优质的旅游体验')).toBeVisible()

    // Check that "Why Choose Us" section is visible
    await expect(page.locator('h2').filter({ hasText: '为什么选择我们' })).toBeVisible()

    // Check that all four feature cards are visible
    await expect(page.getByText('精选线路')).toBeVisible()
    await expect(page.getByText('专业导游')).toBeVisible()
    await expect(page.getByText('价格透明')).toBeVisible()
    await expect(page.getByText('安全保障')).toBeVisible()

    // Check that the contact section is visible
    await expect(page.locator('h2').filter({ hasText: '联系我们' })).toBeVisible()
    await expect(page.getByText('info@travelsite.com')).toBeVisible()
    await expect(page.getByText('+86 123-4567-890')).toBeVisible()
  })

  test('should navigate to about page from navbar', async ({ page }) => {
    // Start at home page
    await page.goto('/')

    // Click on the About link in the navbar
    await page.getByRole('link', { name: '关于' }).click()

    // Wait for navigation and check URL
    await expect(page).toHaveURL('/about')

    // Verify we're on the about page
    await expect(page.locator('h1')).toContainText('关于我们')
  })

  test('should have correct page structure and styling', async ({ page }) => {
    await page.goto('/about')

    // Check that the main container has the correct classes
    const mainContainer = page.locator('.container').first()
    await expect(mainContainer).toBeVisible()

    // Check that white content cards are present
    const contentCards = page.locator('.bg-white.rounded-lg.shadow-lg')
    await expect(contentCards).toHaveCount(2) // Mission and Why Choose Us sections

    // Check that the contact section has primary background
    const contactSection = page.locator('.bg-primary.text-white')
    await expect(contactSection).toBeVisible()
  })

  test('should display all icons correctly', async ({ page }) => {
    await page.goto('/about')

    // Check that all feature icons are visible
    const icons = page.locator('.bg-secondary.text-white.rounded-full')
    await expect(icons).toHaveCount(4) // Four feature cards
  })

  test('should have responsive design', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/about')

    // Verify content is still visible on mobile
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('h2').filter({ hasText: '我们的使命' })).toBeVisible()

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.locator('h1')).toBeVisible()

    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 })
    await expect(page.locator('h1')).toBeVisible()
  })
})
