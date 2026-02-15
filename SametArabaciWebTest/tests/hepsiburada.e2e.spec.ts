import { test } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import { ProductPage } from './pages/ProductPage';

test('Hepsiburada - POM E2E', async ({ page }) => {
  const home = new HomePage(page);
  const search = new SearchPage(page);

  await home.goto();
  await home.acceptCookies();
  await home.focusSearch();
  await home.search('Adidas ayakkabı');

  await search.gotoSearchResult('https://www.hepsiburada.com/ara?q=Adidas%20ayakkab%C4%B1');
  await search.applyFilters();

  await search.gotoSearchResult(
    'https://www.hepsiburada.com/ara?q=Adidas%20ayakkab%C4%B1&filtreler=cinsiyet:Erkek;renk:Beyaz;bedenler:42;fiyat:3000-5000'
  );

  const popup = await search.openFirstProductPopup();
  await popup.waitForTimeout(800);

  const product = new ProductPage(popup);
  await product.addToCart();
  await product.goToCart();
});