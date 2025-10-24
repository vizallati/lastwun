import { test } from '@playwright/test';
import {HomePage} from "../pages/homePage";
import {CheckoutPage} from "../pages/checkoutPage";
import {CartPage} from "../pages/cartPage";
import {ProductPage} from "../pages/productPage";
import {OrderConfirmationPage} from "../pages/orderConfirmationPage";
import * as Data from "../data/testData.json"


let homePage: HomePage;
let checkoutPage: CheckoutPage;
let cartPage: CartPage;
let productPage: ProductPage;
let orderConfirmationPage: OrderConfirmationPage;





test.describe('Order Placement', () => {
    test.beforeEach( async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.goto()
        await homePage.login(Data.username, Data.password)
    })

    test('Single order placement', async ({ page }) => {
        productPage = new ProductPage(page);
        await productPage.addtoCart(Data.productName);
        cartPage = new CartPage(page);
        await cartPage.goto();
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto();
        await checkoutPage.checkoutProducts(Data.firstName, Data.lastName, Data.postalCode)
        orderConfirmationPage = new OrderConfirmationPage(page);
        await orderConfirmationPage.verifyOrderPlacement()
    });


})
