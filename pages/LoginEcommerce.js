
class LoginEcommerce{
    constructor(page){
        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.button = page.getByRole('button',{name:'Login'});
    };

    async login(username,password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.button.click();

    }
}

module.exports = LoginEcommerce;