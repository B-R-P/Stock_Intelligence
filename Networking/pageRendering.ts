import { redirectPage } from '../UI/redirect.js'
import {index} from '../UI/indexPage.js'
import { loggedInPage } from '../UI/restrictedPage.js'
import { IndexContents, stockPageContents,developerPageContents } from './ModelRetriever.js'
import {cache} from './cacheLayer.js'
import {Context} from 'koa'
import { stockInfo } from '../UI/stockPage.js'
import catPage from '../UI/categorize.js'
//TODO: Decide cache template values or overall html
//TODO: Use compiled html component (2000x speed boost)
export const indexPage = async (_params:Context)=>index(
    await IndexContents()
)

export const restrictedPage = async (ctx:Context)=>{
    if(ctx.session==null) return "Invalid Request"
    return loggedInPage(ctx.session.userDetails)
}
export const loginRedirect  = redirectPage

export const stockPage = async (ctx:Context)=>{
    let stockSymbol = ctx.params.stock
    return stockInfo(await stockPageContents(ctx,stockSymbol))
        //     await cache.getCacheOrRetreiveData(
        //         "stock-"+stockSymbol,
        //         () => stockPageContents(ctx,stockSymbol)
        //     )
        // )
    }
export const developerPage = async (ctx:Context)=> catPage(await developerPageContents())