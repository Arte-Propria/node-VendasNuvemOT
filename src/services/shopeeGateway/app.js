import { AsyncLocalStorage } from "async_hooks"
import { config } from "../../config/env.js"

/**
 * Qual app da Shopee atende a requisição. O mesmo gateway serve dois apps:
 * - "house": o app da 3print para as lojas da casa (/gateway/shopee, SHOPEE_3PRINT_*);
 * - "sellers": o app dos lojistas do portal (/gateway/shopee-sellers, SHOPEE_SELLERS_*).
 * O app é escolhido pela rota em que o router foi montado (server.js) e fica
 * no contexto da requisição, para os serviços não precisarem recebê-lo.
 */
export const SHOPEE_APPS = {
	house: () => config.shopeeGateway,
	sellers: () => config.shopeeSellersGateway
}

const storage = new AsyncLocalStorage()

/** Middleware: o resto da requisição roda com o app `name`. */
export const useShopeeApp = (name) => (req, res, next) => storage.run(name, next)

export const currentAppName = () => storage.getStore() || "house"

/** partnerId, partnerKey e host do app da requisição. */
export const currentApp = () => SHOPEE_APPS[currentAppName()]()
