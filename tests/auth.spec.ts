
import {test, expect} from '@playwright/test';

/*
test --> to define a test case
expect --> expect sth to happen on the screen

==> Playwright gives you a browser page
and it's a fixture
What is page?
- A browser tab
- Already opened
- Already cleaned up after the test
You didn’t create it — Playwright did.

Why fixtures exist (real-life analogy)
Imagine every test needs:
Open browser
Open new tab
Close everything after test
Without fixtures → repeated code 😩
With fixtures → Playwright handles it for you 😌
*/

/*
we can define config that works for this file only here 
*/
test.use({
    headless: true,
})
test.describe('Login tests', () => {
    test('Login', {
        annotation: {
            type: 'issue',
            description: 'there is an issue with the login functionality'        }
    } , async ({page}) => {
        // simulate user actions 
        //page.pause(); // act as breakpoint (convert testing mode to debug mode)
        page.goto('http://localhost:5173');
        await page.getByRole('textbox', { name: 'username' }).fill('user');
        await page.getByRole('textbox', { name: 'password' }).fill('password');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByRole('heading', { name: 'Todo list' })).toBeVisible();
    })
})