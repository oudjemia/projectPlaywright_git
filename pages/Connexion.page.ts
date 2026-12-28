import { expect, type Locator, type Page } from "@playwright/test"

export class connexionPage {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    element = {
        email: () => this.page.locator("#champ-email"),
        password: () => this.page.locator("#champ-password"),
        seconnecter: () => this.page.locator("#bouton-connexion"),
       
    }


    // mÃ©thodes
    async saisirEmail(valeur: string) {
        await this.element.email().fill(valeur)
    }

    async saisirpassword(valeur: string) {
        await this.element.password().fill(valeur)
    }
    async cliquerSeconnecter() {
        await this.element.seconnecter().click()
    }
    
}