import { getAllArticles } from "../Logic/News/retriever.js"
import { IndexContentsType } from "UI/indexPage.js"
import { stockDetails } from "UI/stockPage.js"
import { ASDtoTimedStockData, getActiveSecurities, getNSEStockInfo, getPriceChart, getScID, getTop } from "../Logic/Stock/apiFactory.js"
import { getAsyncTopFrom, zip } from "./util.js"
import { SDPtoTimedStock } from "../Logic/Stock/apiFactory.js"
import { Stock, TimedMarket, User } from "types.js"
import { Categories } from "../Logic/News/NewsClasses.js"
import { addedArticlesIds, getArticle, getArticleIds, getArticlesByStock, getPostsByStock, getStockIdMapping } from "../Logic/Database/dbObjectMapping.js"
import { generateNumberID } from "../Logic/util.js"
import articleListener from "../Logic/News/activeRetriever.js"
import retrieveStockInfo from "../Logic/Stock/stockSaver.js"
import { cache } from "./cacheLayer.js"
import { classification_score } from "../Logic/News/classification.js"
import { cateogizeContent } from "UI/categorize.js"
import { IdentifyStocksLoc } from "../Logic/Stock/collection.js"
import { Context } from "koa"
import fourierPredictor from "../Logic/Stock/FourierPredictor.js"
async function getTopTenNews(){
    const newsIterator = getAllArticles()
    return getAsyncTopFrom(newsIterator,10)
}
async function getTopTen(what:'gainers'|'loosers'){
    const gainers =  Object.values(await getTop(what))
    let i = 0;
    let stockDatas = []
    for(const gainer of zip(gainers)){
        for(const stock of gainer){
            if(i++<10)
                stockDatas.push(stock)
            else
                break
        }
    }
    
    return stockDatas.map(SDPtoTimedStock)
}
async function getTopTenActiveStocks(){
    const tenActiveStocks = (await getActiveSecurities("value")).slice(0,10)
    return tenActiveStocks.map(ASDtoTimedStockData)
}

let author = Object.fromEntries(["id", "name", "email", "username", "avatar", "rankScore"].map(i => [i, undefined])) as unknown as User
const samplePosts = async () =>[
    {
    "id": "lkdjfd",
    "author": author,
    "upvote": 0,
    "publishedOn": new Date(),
    "relatedStocks":  [''],
    "title": "Tata Motors: A Bright Future in the Indian Automobile Industry",
    "content": "Tata Motors, a leading automobile manufacturer in India, has been making waves in the industry with its innovative and eco-friendly vehicles. The company has recently launched its electric vehicle (EV) range, showcasing its commitment to sustainable mobility. With the Indian government pushing for electric vehicles and the growing awareness among consumers, Tata Motors is well-positioned to capitalize on this emerging market. The company's strong brand presence and extensive distribution network further contribute to its potential for growth. Investors looking for a promising stock in the Indian automobile sector should consider Tata Motors as a strong contender.",
    },
    {
    "id": "fdgfd",
    "author": author,
    "upvote": 0,
    "publishedOn": new Date(),
    "relatedStocks":  [''],
    "title": "Reliance Industries: A Diversified Powerhouse in the Indian Market",
    "content": "Reliance Industries, led by Mukesh Ambani, has expanded its presence across various sectors, including telecommunications, retail, and petrochemicals. With the successful launch of Jio, Reliance has disrupted the telecom industry, offering affordable data plans and contributing to digital India. The company's retail arm, Reliance Retail, is also growing rapidly, making it a strong player in the Indian retail landscape. As Reliance continues to diversify and innovate, it remains an attractive investment opportunity for investors seeking exposure to a broad range of industries."
    },
    {
    "id": "asdws",
    "upvote": 0,
    "author": author,
    "publishedOn": new Date(),
    "relatedStocks":  [''],
    "title": "HDFC Bank: A Pillar of Stability in the Indian Banking Sector",
    "content": "HDFC Bank, India's largest private sector bank, has consistently delivered strong financial performance and maintained a solid reputation in the market. With a wide range of products and services, the bank caters to the diverse needs of its customers. HDFC Bank's focus on digital innovation and customer-centric approach has helped it stay ahead of the competition. As the Indian economy continues to grow, HDFC Bank's strong market position and commitment to customer satisfaction make it a reliable investment option for those seeking exposure to the Indian banking sector."
    },
    {
    "id": "ghjjh",
    "author": author,
    "upvote": 0,
    "publishedOn": new Date(),
    "relatedStocks":  [''],
    "title": "Infosys: A Global Leader in IT Services from India",
    "content": "Infosys, one of India's leading IT services companies, has established itself as a global player in the technology industry. With a strong presence in various sectors, Infosys offers a wide range of services, including software development, consulting, and outsourcing. The company's focus on innovation and investment in emerging technologies, such as artificial intelligence and automation, positions it well for future growth. As the demand for IT services continues to rise, Infosys remains a solid investment option for those looking to capitalize on the growing Indian IT industry."
    },
    {
    "id": "rtyth",
    "author": author,
    "upvote": 0,
    "publishedOn": new Date(),
    "relatedStocks":  [''],
    "title": "ICICI Bank: A Pioneer in the Indian Financial Services Sector",
    "content": "ICICI Bank, one of India's largest private sector banks, has been a pioneer in the Indian financial services sector since its inception. With a diverse range of products and services, the bank caters to the needs of retail and corporate customers alike. ICICI Bank's focus on digital innovation has helped it maintain a strong market position, as it continues to leverage technology to enhance customer experience. As the Indian economy continues to grow, ICICI Bank's strong market presence and commitment to innovation make it an attractive investment option for those seeking exposure to the Indian banking sector."
    },
    {
    "id": "lkdjfd",
    "author": author,
    "upvote": 0,
    "publishedOn": new Date(),
    "relatedStocks":  [''],
    "title": "Nifty 50: A Reflection of India's Economic Growth and Diversification",
    "content": "The Nifty 50 is a widely followed benchmark index that represents the performance of the top 50 companies listed on the National Stock Exchange of India. The index provides a comprehensive view of the Indian market, as it covers various sectors, including finance, FMCG, IT, infrastructure, and more. As India continues to grow economically, the Nifty 50 serves as an indicator of the country's overall market performance and diversification. Investors looking for exposure to the Indian market can consider the Nifty 50 as a representative index to track the performance of the country's leading companies."
    }
]
export class Retriever<T>{
    private r: ()=>Promise<T>
    constructor(r:()=>Promise<T>){
        this.r = r 
    }
    async getValue(){
        return this.r()
    }
}
export const IndexContents = async ():Promise<IndexContentsType>=>{
    // TODO: Implement Cache Layer seperately
    // const topnews = getTopTenNews()
    // const samplepost = samplePosts()
    // const toptengainers = getTopTen('gainers')
    // const toptenloosers = getTopTen('loosers')
    // const activestocks = getTopTenActiveStocks()
    return {
        TopNews:       new Retriever(getTopTenNews) ,
        CommunityPost: new Retriever(samplePosts),
        topGainers:    new Retriever(()=>getTopTen('gainers')),
        topLoosers:    new Retriever(()=>getTopTen('loosers')),
        activeStocks:  new Retriever(getTopTenActiveStocks)
    }
}

async function getStockInfoRealTime(symbol: string): Promise<stockDetails['stock']> {
    const stockInfo = await getNSEStockInfo(symbol);
    
    return  {
        id: generateNumberID(symbol),//DANGER: use exising id
        symbol: stockInfo.info.symbol,
        General: {
            Name: stockInfo.info.companyName,
            Listing_Date: stockInfo.metadata.listingDate,
            Trading_Segment: stockInfo.securityInfo.tradingSegment,
            Face_Value: stockInfo.securityInfo.faceValue,
            Trading_Status: stockInfo.securityInfo.tradingStatus,
        },
        Tags: {
            Futures_and_Options: stockInfo.info.isFNOSec,
            Cash_Segment: stockInfo.info.isCASec,
            Securities_Lending_and_Borrowing_Scheme: stockInfo.info.isSLBSec,
            Debt_Security: stockInfo.info.isDebtSec,
            Suspended: stockInfo.info.isSuspended,
            Exchange_Traded_Fund: stockInfo.info.isETFSec,
            Delisted: stockInfo.info.isDelisted,
            Municipal_Bond: stockInfo.info.isMunicipalBond,
            Top_10: stockInfo.info.isTop10
        },
        Market: {
          Last_Price: stockInfo.priceInfo.lastPrice,
          Price_Change: stockInfo.priceInfo.change,
          Percentage_Change: stockInfo.priceInfo.pChange,
          Previous_Close: stockInfo.priceInfo.previousClose,
          Open_Price: stockInfo.priceInfo.open,
          Close_Price: stockInfo.priceInfo.close,
          Volume_Weighted_Average_Price: stockInfo.priceInfo.vwap,
          Lower_Circuit_Price: stockInfo.priceInfo.lowerCP,
          Upper_Circuit_Price: stockInfo.priceInfo.upperCP,
          Intraday: stockInfo.priceInfo.intraDayHighLow,
          Weelkly: stockInfo.priceInfo.weekHighLow,
          Indicative_Net_Asset_Value: stockInfo.priceInfo.iNavValue,
          Avg_Price_to_Earning_in_Sector: stockInfo.metadata.pdSectorPe
        },
        Industry: stockInfo.industryInfo
    };
}
async function getStockInfo(symbol:string):Promise<stockDetails['stock']>{
    let r = await retrieveStockInfo(symbol)//TODO: Use existing details. Don't save stock always
    if(r==undefined) return getStockInfoRealTime(symbol)
    return r
}
async function retreiveChart(symbol:string):Promise<stockDetails['chartData']>{
    let chartInfo

    try {
        let sc_id = await getScID(symbol)
        chartInfo = await getPriceChart(sc_id);
    } catch (error) {
        console.error("Error fetching stock information:", error);
        throw error;
    }
    return chartInfo.chartActulaData
}

async function getCategorizedArticles(stockId:number):Promise<stockDetails['news']>{
    let articles = await getArticlesByStock(stockId)
    return Categories.map(category=>[category,articles.filter(article=>article.category===category)])
}
/**One day predictor*/
function stockPrediction(chartData:stockDetails['chartData']):stockDetails['stockPrediction']{
    if(chartData.length<2) return []
    const lastTime = chartData.at(-1)?.time||0
    let interval = chartData.reduce((a,b)=>a+b.time,0)/chartData.length
    let values = chartData.map(p=>p.value)
    let today = new Date()
    today.setHours(15); // 3 PM 
    today.setMinutes(30); // 30 minutes
    let timeLeft = today.getTime()-lastTime//Time upto closing
    if(timeLeft<=0) return []//CHECK: will it happen
    let predictions = fourierPredictor(values,Math.floor(timeLeft/interval))
    return predictions.map((p,index)=>{
        return {x:lastTime+(index+1)*interval,y:p}
    })    
}
// let stockIds = await getStockIdMapping() 
export async function stockPageContents(ctx:Context,stockSymbol:string):Promise<stockDetails>{
    let chart        = retreiveChart(stockSymbol)
    let stockDetails = await getStockInfo(stockSymbol)
    let articles     = getCategorizedArticles(stockDetails.id)
    let post         = getPostsByStock(stockDetails.id)
    let cdata = (await chart)
    // let cdata = x.slice(0,Math.floor(x.length/2))
    let prediction = stockPrediction(cdata)
    return {
        stock: stockDetails,
        stockPrediction: prediction,
        posts: await post,
        isAuthenticated: ctx.isAuthenticated(),
        news: await articles,
        chartData: cdata//await chart,
        
    }
}
export async function developerPageContents():Promise<cateogizeContent>{
    let ids:string[] = await cache.getCacheOrRetreiveData("articleId",getArticleIds)
    let added = await addedArticlesIds()
    let current = ids.filter(id=>!added.includes(id))
    let randomArticleId= current[Math.floor(Math.random()*(current.length-1))]
    let article = await getArticle(randomArticleId)
    let score = classification_score(article.title+" "+article.description+" "+article.content) as cateogizeContent['category_scores']
    return {
        stock:IdentifyStocksLoc(article.content),
        article:article,
        category_scores:score
    }
}
// const listener = new articleListener(true)
