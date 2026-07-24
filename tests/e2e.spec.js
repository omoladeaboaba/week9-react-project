import { test, expect } from '@playwright/test';

test('todo app adds and completes a task in the browser', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /react testing internship demo/i })).toBeVisible();
  await page.getByLabel('New task').fill('Ship the internship demo');
  await page.getByRole('button', { name: /add task/i }).click();

  await expect(page.getByText('Ship the internship demo')).toBeVisible();
  await page.getByRole('checkbox', { name: /toggle ship the internship demo/i }).check();

  await expect(page.getByText(/tasks remaining:/i)).toBeVisible();
});
