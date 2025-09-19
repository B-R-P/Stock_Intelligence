import { Stock, TimedMarket } from "types.js";
import { getNSEStockInfo } from "./apiFactory.js";
import { generateNumberID } from "../util.js";
import { saveStock, saveTimedStock } from "../Database/dbObjectMapping.js";
// import { readFileSync } from "fs";
// import path from "path";
import assert from "assert";
// const stockList: { [id: string] : string; } = JSON.parse(readFileSync(path.resolve(process.cwd(),'./Logic/Stock/stocks.json'),'utf-8'))
async function getStockDetails(symbol: string):Promise<[Stock,TimedMarket]> {
    const stockInfo = await getNSEStockInfo(symbol);
    assert(stockInfo.info.symbol.toLowerCase().trim()===symbol.toLowerCase(),`Symbol: ${symbol} got: ${stockInfo.info.symbol}`) 
    const id = generateNumberID(stockInfo.info.symbol)
    let stock  = {
        id: id,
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
        Industry: stockInfo.industryInfo
    };
    const unixTime = (date:Date)=>Math.floor(date.getTime() / 1000)
    let Market =  {
        Time: unixTime(new Date(stockInfo.metadata.lastUpdateTime)),
        stockId: id,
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
      }
    return [stock,Market]  
}
export default async function saver(symbol:string){
    try{
        let [stock,data] = await getStockDetails(symbol)
        try{
            //TODO: check stock already exist
            await saveStock(stock)
            await saveTimedStock(data)
        }catch(err){
            console.log("Can't save " +symbol)
            console.error(err)
            console.log(data)
            console.log(stock)
            return {Market:data,...stock}
        }
        return {Market:data,...stock}
    }catch(err){
        console.log("Can't retrieve "+symbol)
        console.error(err)
    }   
}
// let stockSymbols = [...new Set(Object.keys(stockList))]
// await Promise.all(stockSymbols.map(saver))
