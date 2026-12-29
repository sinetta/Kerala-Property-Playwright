export class kphomepage{
    constructor(page){
        this.page=page;
        this.logo=page.locator(".brand-logo");
        this.myhome=page.getByRole('heading',{name:"My Home"});
        this.username=page.getByRole('heading',{name:"meenu"});
        this.property=page.getByText("My Properties");
        this.account=page.getByRole('link',{name:"My Account"});
    }



   async accountClick()
    {
        await this.account.click();
    }

    async logoClick()
    {
        await this.logo.click();
    }
}