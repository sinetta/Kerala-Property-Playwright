import { test ,expect } from "../Fixtures/test-fixture.js";
// import {test,expect} from "@playwright/test";
// import {kploginpage} from "../pages/kploginpage.js";

// let login;

test.describe.configure({mode:'serial'})

    test.beforeEach("url loading",async({page})=>
    {
        await page.goto('member/login/')
        // login=new kploginpage(page);
    })

    test("verify logo is visible",async({page,login})=>
    {
        await expect(login.logo).toBeVisible();
        await page.waitForTimeout(3000);
    });

    test("valid login",async({page,login})=>
    {
        await login.setValues(process.env.LOGINUSERNAME,process.env.LOGINPASSWORD);
        await login.loginClick();
        await expect(page).toHaveURL("https://keralaproperty.in/member/myhome/");
        await page.waitForTimeout(3000);
    });

    test("invalid login",async({page,login})=>
    {
        await login.setValues("athira123@gmail.com","athira123");
        await login.loginClick();
        await expect(page).toHaveURL(process.env.BASEURL);
        await page.waitForTimeout(3000);
    });

    test("navigation of logo while clicking",async({page,login})=>
    {
        await login.logoClick();
        await expect(page).toHaveURL("https://keralaproperty.in/");
        await page.waitForTimeout(3000);
    });

