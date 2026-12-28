import { expect, type Locator, type Page } from "@playwright/test"

export class AccueilPage {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    element = {
        connexion: () => this.page.locator("#lien-connexion"),
         Déconnexion: () => this.page.locator("#bouton-deconnexion"),
        

    }

    // mÃ©thodes
    async cliquerconnexion() {
        await this.element.connexion().click()
    }
        getBtDeconnexion(){
        return this.element.Déconnexion()
    }
}

