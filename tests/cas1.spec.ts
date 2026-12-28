import test, { expect } from "@playwright/test"
import { AccueilPage } from "../pages/Accueil.page"
import { connexionPage } from "../pages/Connexion.page"

let ac: AccueilPage
let cp: connexionPage

test.beforeEach(async ({ page }) => {
    await page.goto("https://adjuge.thrundrz.fr/")
    ac = new AccueilPage(page)
    cp = new connexionPage(page)

})
test("login", async ({ page }) => {

    await ac.cliquerconnexion()
    await expect(page).toHaveURL(/connexion/)
    await cp.saisirEmail("membre1@adjuge.test")
    await cp.saisirpassword("Password123!")
    await cp.cliquerSeconnecter()
    await expect(ac.getBtDeconnexion()).toBeVisible()

})