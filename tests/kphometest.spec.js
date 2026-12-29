import { test ,expect } from "../Fixtures/test-fixture.js";

// import {test,expect} from "@playwright/test";
// import {kploginpage} from "../pages/kploginpage.js";
// import {kphomepage} from "../pages/kphomepage.js";
// let login;
// let home;

test.describe.configure({mode:'serial'});

    test.beforeEach("url loading",async({page})=>
    {
        await page.goto("member/myhome/")
        // login=new kploginpage(page);
        // await login.setValues(process.env.LOGINUSERNAME,process.env.LOGINPASSWORD);
        // await login.loginClick();
        // await expect(page).toHaveURL("https://keralaproperty.in/member/myhome/");
        // home=new kphomepage(page);
        

    })

    test("verify logo is visible",async({page,home})=>
    {
        await expect(home.logo).toBeVisible();
        await page.waitForTimeout(3000);
    });

    test("verify user name is visible",async({page,home})=>
    {
        await expect(home.username).toBeVisible();
        await page.waitForTimeout(3000);
    });

    test("verify property text is visible",async({page,home})=>
    {
        await expect(home.property).toBeVisible();
        await page.waitForTimeout(3000);
    });

    test("verify my home title is visible",async({page,home})=>
    {
        await expect(home.myhome).toBeVisible();
        await page.waitForTimeout(3000);
    })


    test("valid account",async({page,home})=>
    {
       
        await home.accountClick();
        await expect(page).toHaveURL("https://keralaproperty.in/member/myhome/");
        await page.waitForTimeout(3000);
    });
