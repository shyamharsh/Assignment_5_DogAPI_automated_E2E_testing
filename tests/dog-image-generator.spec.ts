import { test, expect } from '@playwright/test';

test.describe('Successfull Dog Image Retreival', () => {
    test('should retrieve Dog image successfully when page load', async ({ page }) => {
      // Navigate to app
      await page.goto('/')

      // Wait for the API response to complete
      const responsePromise = page.waitForResponse('**/api/dogs/random')

      // Wait for the API call to finish
      await responsePromise

      // Loacte the dog image
      const image = page.locator('.dog-image')

      
      // verify image has source value and it start with https://
      await expect(image).toHaveAttribute('src', /https:\/\//)

    })
    test('should retrieve dog image successfully when button clicked', async ({ page }) => {
      //Navigate to app
      await page.goto('/')

      // Wait for the first load
      await page.waitForResponse('**/api/dogs/random')

      // Wait for the API response to complete
      const responsePromise = page.waitForResponse('**/api/dogs/random')

      //Click get another dog button
      await page.getByRole('button', { name: 'Get Another Dog' }).click()

      // wait for the API call to finish
      await responsePromise

      // Locate the dog image
      const image = page.locator('.dog-image')

      // verify the image has source value and it start with https://
      await expect(image).toHaveAttribute('src', /https:\/\//)

    })
})

test.describe('Error Handling', () => {
  test('should show error on API failure', async ({ page }) => {
    // Mock API to fail
    await page.route('**/api/dogs/random', async (route) => {
      await route.abort()
    })

    // Navigate to the app
    await page.goto('/')

    // click get another dog button
    await page.getByRole('button', { name: 'Get Another Dog' }).click()

    // Locate error element
    const errorMessage = page.locator('.error')

    //verify error element containing word error
    await expect(errorMessage).toContainText(/error/i)

    //verify error element is visible
    await expect(errorMessage).toBeVisible()

  })
})

  
