import { test as base,expect } from '@playwright/test';
import { kploginpage } from "../pages/kploginpage";
import { kphomepage } from "../pages/kphomepage";

export const test =base.extend({

    login: async({ page },use) => {
        //await use(new kploginpage(page));
        const login = new kploginpage(page);
        await use(login);
    },

    home: async({page} , use) =>
    {
        const home = new kphomepage(page);
        await use(home);
    },

});

export { expect };

