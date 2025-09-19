import { SQL, eq, getTableColumns, inArray, sql } from 'drizzle-orm'
import { db } from './dbManager.js'
import { Article, Post, Stock, TimedMarket, User, Prediction } from '../../types.js'
import { articleTable, PostTable, PostStockRelation, StockArticleRelation, stockTable, Users, TimeRelatedData, customCategory, userPrediction } from './schema.js';
import { alias } from 'drizzle-orm/pg-core';
import stockSaver from '../Stock/stockSaver.js';
//TODO: Use prepared statements for more performance

export async function saveStock(stock:Stock){
    let {id,symbol,...categories} = stock
    let result = {id:id,symbol:symbol,...categories.Tags,...categories.Industry,...categories.General}
    return db.insert(stockTable).values(result).onConflictDoNothing()
}
export async function saveTimedStock(details:TimedMarket){
    let {Weelkly,Intraday,Lower_Circuit_Price,Upper_Circuit_Price,Avg_Price_to_Earning_in_Sector,...other} = details
    let result  = {
        Intraday_min:        Intraday.min,
        Intraday_max:        Intraday.max,
        Intraday_value:      Intraday.value,
        Lower_Circuit_Price: parseFloat(Lower_Circuit_Price),
        Upper_Circuit_Price: parseFloat(Upper_Circuit_Price),
        Avg_Price_to_Earning_in_Sector: Avg_Price_to_Earning_in_Sector=="NA"?0:Avg_Price_to_Earning_in_Sector,
        ...other
    }    
    return db.insert(TimeRelatedData).values(result).onConflictDoNothing()
}
export async function getStock(symbol:string):Promise<Stock|undefined>{
    let r = await db.select().from(stockTable).where(eq(stockTable.symbol,symbol))
    if(r.length<1) return
    let d = r[0]
    return {
        id: d.id,
        symbol: d.symbol,
        General: {
            Name: d.Name,
            Listing_Date: d.Listing_Date,
            Trading_Segment: d.Trading_Segment,
            Face_Value: d.Face_Value,
            Trading_Status: d.Trading_Status,
        },
        Tags: {
            Futures_and_Options:d.Futures_and_Options,
            Cash_Segment:d.Cash_Segment,
            Securities_Lending_and_Borrowing_Scheme:d.Securities_Lending_and_Borrowing_Scheme,
            Debt_Security:d.Debt_Security,
            Suspended:d.Suspended,
            Exchange_Traded_Fund:d.Exchange_Traded_Fund,
            Delisted:d.Delisted,
            Municipal_Bond:d.Municipal_Bond,
            Top_10:d.Top_10,
        },
        Industry: {
            macro: d.macro,
            sector: d.sector,
            industry: d.industry,
            basicIndustry: d.basicIndustry,
        }
    }
}
// export async function getTimedMarket(stockId:number,time?:number){
//     let r = await db.select().from(TimeRelatedData).where(eq(TimeRelatedData.stockId,stockId))
//     let d = r[0]
    
// }
const existingStocks = (await db.select({symbol:stockTable.symbol}).from(stockTable)).map(i=>i.symbol)
export async function saveArticle(articleDetails:Article){
    const {relatedStocks,...article} = articleDetails
    for(const stock in relatedStocks){
        if(!(stock in existingStocks)){
            let r = await stockSaver(stock)
            if(r==undefined){
                //Remove unsavable stocks
                // TODO: Solve
                const index = relatedStocks.indexOf(stock);
                if (index > -1) { 
                    relatedStocks.splice(index, 1); 
                }
            }
        }
    }
    const i = db.insert(articleTable).values(article).onConflictDoNothing()
    if(relatedStocks.length==0) return i
    let stocks = await db
                    .select({id:stockTable.id})
                    .from(stockTable)
                    .where(inArray(stockTable.symbol,relatedStocks))
    const articleId = article.id
    await i//relation should be inserted after article inserted
    let i2 =  db
        .insert(StockArticleRelation)
        .values(
            stocks.map(stock=>{
                return {stockID:stock.id,articleID:articleId}
            })
        ).onConflictDoNothing()
    return i2
}
export async function getStockIdMapping():Promise<{[k: string]: number;}>{
    let result = await db
                    .select({symbol:stockTable.symbol,id:stockTable.id})
                    .from(stockTable)
    return Object.fromEntries(result.map(r=>[r.symbol,r.id]))
}
// export async function getArticle(id:string):Promise<Article>{
//     let AsyncArticle = db.select().from(articleTable).where(eq(articleTable.id,id))
//     let AsyncRelatedStock = db.select({stock:StockArticleRelation.stockID}).from(StockArticleRelation)
//     const relatedStocks = (await AsyncRelatedStock).map(async (details)=>{
//         let d = await db.select({symbol:stockTable.symbol}).from(stockTable).where(eq(stockTable.id,details.stock))
//         return d[0].symbol
//     })
//     let articles = (await AsyncArticle)[0] as Omit<Article,'relatedStocks'>
//     return {relatedStocks:await Promise.all(relatedStocks),...articles}
// }
export async function getArticle(id:string):Promise<Article>{
    let result = await db
        .select({
            id:          articleTable.id,
            url:         articleTable.url,
            title:       articleTable.title,
            image:       articleTable.image,
            description: articleTable.description,
            content:     articleTable.content,
            sentiment:   articleTable.sentiment,
            category:    articleTable.category,
            published:   articleTable.published,
            relatedStocks: sql`json_agg(${stockTable.symbol})` as SQL<string[]>
        })
        .from(articleTable)
        .where(eq(articleTable.id,id))
        .leftJoin(
            stockTable,
            inArray(
                stockTable.id,
                db
                .select({id:StockArticleRelation.stockID})
                .from(StockArticleRelation)
                .where(eq(StockArticleRelation.articleID,articleTable.id))
            )
        ).groupBy(articleTable.id)
    return result[0]
}
export async function getArticlesByStock(id:number):Promise<Article[]>{
    return db
        .select({
            id:          articleTable.id,
            url:         articleTable.url,
            title:       articleTable.title,
            image:       articleTable.image,
            description: articleTable.description,
            content:     articleTable.content,
            sentiment:   articleTable.sentiment,
            category:    articleTable.category,
            published:   articleTable.published,
            relatedStocks: sql`json_agg(${stockTable.symbol})` as SQL<string[]>
        })
        .from(articleTable)
        .where(inArray(
            articleTable.id,
            db
                .select({id:StockArticleRelation.articleID})
                .from(StockArticleRelation)
                .where(eq(StockArticleRelation.stockID,id))
            )
        )
        .leftJoin(
            stockTable,
            inArray(
                stockTable.id,
                db
                    .select({id:StockArticleRelation.stockID})
                    .from(StockArticleRelation)
                    .where(eq(StockArticleRelation.articleID,articleTable.id))
            )
        ).groupBy(articleTable.id)
}
export async function getArticleIds(): Promise<string[]>{
    let IDs = await db.select({id:articleTable.id}).from(articleTable)
    return IDs.map(d=>d.id)
}
/**Temp: TODO: remove later */
export async function addedArticlesIds(): Promise<string[]>{
    let IDs = await db.select({id:customCategory.articleId}).from(customCategory)
    return IDs.map(d=>d.id)
}
export async function addArticleCategory(content:typeof customCategory.$inferInsert){
    return db.insert(customCategory).values(content)
}
export async function savePost(postDetails:Post){
    const {relatedStocks,author,...post} = postDetails
    let d2 = await db.select({id:stockTable.id}).from(stockTable).where(inArray(stockTable.symbol,relatedStocks))
    let stockIDs = d2.map(s=>s.id)
    let np = {
        author:author.id,
        relatedStocks: stockIDs,
        ...post
    }
    const i = db.insert(PostTable).values(np)
    const postId = post.id
    const postRelations = stockIDs.map(stockId=>{
        return {postID: postId,stockID: stockId}
    })
    const i2 = db.insert(PostStockRelation).values(postRelations)
    return Promise.all([i,i2])
}

// export async function getPost(id:string):Promise<Post>{
//     let AsyncPost = db.select().from(PostTable).where(eq(PostTable.id,id))
//     let AsyncRelatedStock = db.select({stock:PostStockRelation.stockID}).from(PostStockRelation).where(eq(PostStockRelation.postID,id))
//     const stockIDs = (await AsyncRelatedStock).map(details=>details.stock)
//     let relatedStocks = await db.select({symbol:stockTable.symbol}).from(stockTable).where(inArray(stockTable.id,stockIDs))
//     let {author,...p} = (await AsyncPost)[0]
//     let a = await db.select().from(Users).where(eq(Users.id,author))
//     return {relatedStocks:relatedStocks.map(s=>s.symbol),author:a[0],...p}
// }
export async function getPost(postId: string):Promise<Post> {
    const authorDetails = alias(Users,'ad')
    let result = await db
        .select({
            id: PostTable.id,
            title: PostTable.title,
            content: PostTable.content,
            upvote: PostTable.upvote,
            publishedOn: PostTable.publishedOn,
            relatedStocks: sql`array_agg(${stockTable.symbol})` as SQL<string[]>,
            author: sql`row_to_json(${authorDetails})` as SQL<User>
        })
        .from(PostTable)
        .where(eq(PostTable.id,postId))
        .leftJoin(authorDetails,eq(authorDetails.id,PostTable.id))
        .leftJoin(
            stockTable,
            inArray(
                stockTable.id,
                db
                .select({id:PostStockRelation.stockID})
                .from(PostStockRelation)
                .where(eq(PostStockRelation.postID,PostTable.id))
            )
        ).groupBy(PostTable.id)
    return result[0]
}

type valueof<T> = T[keyof T];
const mapping = Object.fromEntries(Object.entries(getTableColumns(Users)).map(([name,column])=>[column.name,name])) as Record<string,keyof User>
const UserMapper = {
    mapFromDriverValue(dvalue:Record<string,valueof<User>>) {
       let entries = Object.entries(dvalue)
       let result =  Object.fromEntries(entries.map(([k, v]) => [mapping[k], v]))
       return result as unknown as User//TODO: tempfix
    }
}
const authorDetails = alias(Users,'ad')
export async function getPostsByStock(id:number):Promise<Post[]>{
    return db
        .select({
            id: PostTable.id,
            title: PostTable.title,
            content: PostTable.content,
            upvote: PostTable.upvote,
            publishedOn: PostTable.publishedOn,
            relatedStocks: sql`json_agg(${stockTable.symbol})` as SQL<string[]>,
            author: sql`row_to_json(${authorDetails})`.mapWith(UserMapper)
        })
        .from(PostTable)
        .where(
            inArray(
                PostTable.id,
                db
                .select({id:PostStockRelation.postID})
                .from(PostStockRelation)
                .where(eq(PostStockRelation.stockID,id))
            )
        )
        .leftJoin(authorDetails,eq(authorDetails.id,PostTable.author))
        .leftJoin(
            stockTable,
            inArray(
                stockTable.id,
                db
                .select({id:PostStockRelation.stockID})
                .from(PostStockRelation)
                .where(eq(PostStockRelation.postID,PostTable.id))
            )
        ).groupBy(PostTable.id,authorDetails.id)
}
// export async function addStock(stockDetails:Stock){
//     return db.insert(stockTable).values(stockDetails)
// }

// export async function getStockDetails(id:number):Promise<Stock>{
//     let result = await db.select().from(stockTable).where(eq(stockTable.id,+id))
//     return result[0]
// }

// export async function getStockDetailsBySymbol(symbol:string):Promise<Stock>{
//     let result = await db.select().from(stockTable).where(eq(stockTable.symbol,symbol))
//     return result[0]
// }

export async function addNewUser(user:User){
    return db.insert(Users).values(user)
}

export async function getUser(id:number):Promise<User>{
    let result = await db.select().from(Users).where(eq(Users.id,id))
    return result[0]
}

export async function getUserByUserName(username:string):Promise<User|null>{
    let values = await db.select().from(Users).where(eq(Users.username,username))
    return values.length==1?values[0]:null
}

export async function addPrediction(p:Prediction){
    await db.insert(userPrediction).values({
        stock: p.stockID,
        user: p.user.id,
        time: p.time,
        prediction: p.prediction
    })
}