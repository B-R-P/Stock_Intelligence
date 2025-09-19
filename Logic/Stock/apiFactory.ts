import {Stock, TimedStockData} from "../../types.js"
import { NseIndia } from "stock-nse-india";
import { AssertionError } from 'assert';
import fetch from 'node-fetch';
import { RequestInit } from "node-fetch";
const BASE_URL = "https://api.moneycontrol.com/mcapi/"
interface AutoCompleteReponse {
    link_src:      string;
    link_track:    string;
    pdt_dis_nm:    string;
    sc_id:         string;
    stock_name:    string;
    sc_sector_id:  string;
    sc_sector:     string;
}
interface CompanyInfo {
    companyName: string;
    lastPrice:   string;
    perChange:   string;
    marketCap:   string;
    scTtm:       string;
    perform1yr:  string;
    priceBook:   string;
}
interface Quote {
    language: string;
    region: string;
    quoteType: string;
    typeDisp: string;
    quoteSourceName: string;
    triggerable: boolean;
    customPriceAlertConfidence: string;
    currency: string;
    exchange: string;
    shortName: string;
    longName: string;
    messageBoardId: string;
    exchangeTimezoneName: string;
    exchangeTimezoneShortName: string;
    gmtOffSetMilliseconds: number;
    market: string;
    esgPopulated: boolean;
    marketState: string;
    regularMarketChangePercent: number;
    regularMarketPrice: number;
    firstTradeDateMilliseconds: number;
    priceHint: number;
    regularMarketChange: number;
    regularMarketTime: number;
    regularMarketDayHigh: number;
    regularMarketDayRange: string;
    regularMarketDayLow: number;
    regularMarketVolume: number;
    regularMarketPreviousClose: number;
    bid: number;
    ask: number;
    fullExchangeName: string;
    financialCurrency: string;
    regularMarketOpen: number;
    averageDailyVolume3Month: number;
    averageDailyVolume10Day: number;
    fiftyTwoWeekLowChange: number;
    fiftyTwoWeekLowChangePercent: number;
    fiftyTwoWeekRange: string;
    fiftyTwoWeekHighChange: number;
    fiftyTwoWeekHighChangePercent: number;
    fiftyTwoWeekLow: number;
    fiftyTwoWeekHigh: number;
    fiftyTwoWeekChangePercent: number;
    earningsTimestampStart: number;
    earningsTimestampEnd: number;
    trailingAnnualDividendRate: number;
    trailingPE: number;
    dividendRate: number;
    trailingAnnualDividendYield: number;
    dividendYield: number;
    epsTrailingTwelveMonths: number;
    epsForward: number;
    sharesOutstanding: number;
    bookValue: number;
    fiftyDayAverage: number;
    fiftyDayAverageChange: number;
    fiftyDayAverageChangePercent: number;
    twoHundredDayAverage: number;
    twoHundredDayAverageChange: number;
    twoHundredDayAverageChangePercent: number;
    marketCap: number;
    forwardPE: number;
    priceToBook: number;
    sourceInterval: number;
    exchangeDataDelayedBy: number;
    averageAnalystRating: string;
    tradeable: boolean;
    cryptoTradeable: boolean;
    symbol: string;
}
export const QuoteFields = Object.freeze({
    CURRENCY                   : "currency",
    FROMCURRENCY               : "fromCurrency",
    TOCURRENCY                 : "toCurrency",
    EXCHANGETIMEZONENAME       : "exchangeTimezoneName",
    EXCHANGETIMEZONESHORTNAME  : "exchangeTimezoneShortName",
    GMTOFFSETMILLISECONDS      : "gmtOffSetMilliseconds",
    REGULARMARKETCHANGE        : "regularMarketChange",
    REGULARMARKETCHANGEPERCENT : "regularMarketChangePercent",
    REGULARMARKETPRICE         : "regularMarketPrice",
    REGULARMARKETTIME          : "regularMarketTime",
    PREMARKETTIME              : "preMarketTime",
    POSTMARKETTIME             : "postMarketTime",
    EXTENDEDMARKETTIME         : "extendedMarketTime"
});
type ValuesOf<T> = T[keyof T]
type QuoteExtraFields = ValuesOf<typeof QuoteFields>
interface TradingPeriod {
    timezone: string;
    end: number;
    start: number;
    gmtoffset: number;
}

interface CurrentTradingPeriod {
    pre: TradingPeriod;
    regular: TradingPeriod;
    post: TradingPeriod;
}

interface Meta {
    currency: string;
    symbol: string;
    exchangeName: string;
    instrumentType: string;
    firstTradeDate: number;
    regularMarketTime: number;
    gmtoffset: number;
    timezone: string;
    exchangeTimezoneName: string;
    regularMarketPrice: number;
    chartPreviousClose: number;
    previousClose: number;
    scale: number;
    priceHint: number;
    currentTradingPeriod: CurrentTradingPeriod;
    tradingPeriods: TradingPeriod[][];
    dataGranularity: string;
    range: string;
    validRanges: string[];
}

interface Indicators {
    quote: {
        high: number[];
        open: number[];
        low: number[];
        volume: number[];
    }[];
}

interface Chart {
    meta: Meta;
    timestamp: number[];
    indicators: Indicators;
}
export const ChartRange = Object.freeze({
    ONE_DAY     : "1d",
    FIVE_DAYS   : "5d",
    ONE_MONTH   : "1mo",
    THREE_MONTH : "3mo",
    SIX_MONTH   : "6mo",
    ONE_YEAR    : "1y",
    TWO_YEAR    : "2y",
    FIVE_YEAR   : "5y"
});
export const ChartInterval = Object.assign({},ChartRange,Object.freeze({
    YEAR_TO_DATE : "ytd",
    MAX          : "max"
}))
type ChartRangeType = ValuesOf<typeof ChartRange>
type ChartIntervalType = ValuesOf<typeof ChartInterval>
interface ApiResponse<T> {
    success: 1|0;
    data: T;
}
interface ApiResponse2<T>{
    result: T[];
    error: null|string;
}
interface StockQuota{
    quoteResponse: ApiResponse2<Quote>;
}
interface StockChart{
    chart: ApiResponse2<Chart>;
}
interface CompanyData {
    /**High of the day, null if not available.*/
    HN: null|string;
    /**High price of the stock.*/
    HP: string;
    /**Display ID of the company.*/
    DISPID: string;
    /**Percentage change in the stock price over the last 5 years.*/
    cl5yPerChange: string;
    /**Bid quantity.*/
    BIDQ: string;
    /**Value of the stock change over the last 3 months.*/
    cl3mVal: string;
    /**Bid price.*/
    BIDP: string;
    /**New subsector of the company.*/
    newSubsector: string;
    /**Date of the stock price change over the last 1 month.*/
    cl1mDt: string;
    /**Price-to-Cash ratio.*/
    P_C: number;
    /**Year of the data.*/
    YR: string;
    /**Value of the stock change over the last 2 years.*/
    cl2yVal: string;
    /**Subsector of the company.*/
    SC_SUBSEC: string;
    /**TTM (Trailing Twelve Months) consolidated value of the stock.*/
    sc_ttm_cons: null;
    /**TTM value of the stock.*/
    SC_TTM: string;
    /**Year-to-date value of the stock.*/
    clYtdVal: string;
    /**Date of the stock price change over the last 6 months.*/
    cl6mDt: string;
    /**Value of the stock change over the last 1 week.*/
    cl1wVal: string;
    /**Time of data update.*/
    "0": string;
    /**Change in the stock price over the last 1 month.*/
    cl1mChange: string;
    /**Change in the stock price over the last 3 months.*/
    cl3mChange: string;
    /**150-day average of the stock price.*/
    "150DayAvg": string;
    /**Year-to-date change in the stock price.*/
    clYtdChange: string;
    /**Total buy quantity.*/
    tot_buy_qty: number;
    /**Year-to-date date of the stock.*/
    clYtdDt: string;
    /**Group classification.*/
    Group: string;
    /**Accumulated order quantity.*/
    ACCOD: string;
    /**Date of the stock price change over the last 3 years.*/
    cl3yDt: string;
    /**Date of the last high.*/
    LTHDate: string;
    /**Date of the stock price change over the last 3 months.*/
    cl3mDt: string;
    /**Dividend yield.*/
    DYCONS: string;
    /**National Stock Exchange (NSE) ID.*/
    NSEID: string;
    /**52-week high price.*/
    "52H": string;
    /**Average delivery volume per 8 days.*/
    AvgDelVolPer_8day: null;
    /**52-week low price.*/
    "52L": string;
    /**Book value.*/
    BV: string;
    /**Market lot.*/
    MKTLOT: string;
    /**Average delivery volume over the last 20 days.*/
    DVolAvg20: string;
    /**Offer price.*/
    OFFERP: string;
    /**Offer quantity.*/
    OFFERQ: string;
    /**Value of the stock change over the last 6 months.*/
    cl6mVal: string;
    /**Average volume quantity delivered over the last 20 days.*/
    AvgVolQtyDel_20day: null;
    /**Value of the stock change over the last 1 month.*/
    cl1mVal: string;
    /**Price-to-book ratio consolidated.*/
    PBCONS: "-"|string;
    /**5-day average of the stock price.*/
    "5DayAvg": string;
    /**Average delivery volume per 3 days.*/
    AvgDelVolPer_3day: null;
    /**Session ID.*/
    sessionId: string;
    /**Transaction ID.*/
    TID: string;
    /**Shares outstanding.*/
    SHRS: string;
    /**50-day average of the stock price.*/
    "50DayAvg": string;
    /**Change in the stock price over the last 3 years.*/
    cl3yChange: string;
    /**Immediate subsector ID.*/
    im_scid: string;
    /**Average delivery volume over the last 10 days.*/
    DVolAvg10: string;
    /**Average volume quantity traded over the last 20 days.*/
    AvgVolQtyTraded_20day: null;
    /**Last traded price.*/
    LP: string;
    /**Lower circuit limit.*/
    lower_circuit_limit: string;
    /**Upper circuit limit.*/
    upper_circuit_limit: string;
    /**Type.*/
    ty: string;
    /**Date of the stock price change over the last 1 week.*/
    cl1wDt: string;
    /**Date of the stock price change over the last 5 years.*/
    cl5yDt: null|string;
    /**Industry price-to-earnings ratio.*/
    IND_PE: string;
    /**Percentage change in the stock price over the last 1 year.*/
    cl1yPerChange: string;
    /**Value of the stock change over the last 3 years.*/
    cl3yVal: string;
    /**Date of the 52-week high.*/
    "52HDate": string;
    /**Opening price of the stock.*/
    OPN: string;
    /**Percentage change in the stock price over the last 1 month.*/
    cl1mPerChange: string;
    /**Data time.*/
    DTTIME: string;
    /**Full name of the stock.*/
    SC_FULLNM: string;
    /**Average delivery volume over the last 5 days.*/
    DVolAvg5: string;
    /**Date of the last low.*/
    LTLDate: string;
    /**Dividend yield.*/
    DY: string;
    /**Exchange traded fund.*/
    etf: number;
    /**Year-to-date percentage change in the stock price.*/
    clYtdPerChange: string;
    /**ISIN ID.*/
    isinid: string;
    /**Date of the stock price change over the last 2 years.*/
    cl2yDt: string;
    /**Slug.*/
    slug: string;
    /**Average delivery volume per 20 days.*/
    AvgDelVolPer_20day: null;
    /**Value of the stock change over the last 5 years.*/
    cl5yVal: null;
    /**Percentage change in the stock price over the last 2 years.*/
    cl2yPerChange: string;
    /**Price change.*/
    pricechange: string;
    /**Average delivery volume per 5 days.*/
    AvgDelVolPer_5day: null;
    /**200-day average of the stock price.*/
    "200DayAvg": string;
    /**Volume.*/
    VOL: string;
    /**Price percentage change.*/
    pricepercentchange: string;
    /**Exchange.*/
    exchange: string;
    /**Subsector map index.*/
    sc_mapindex: null;
    /**Average delivery volume over the last 30 days.*/
    DVolAvg30: string;
    /**Change in the stock price over the last 1 week.*/
    cl1wChange: string;
    /**Average price.*/
    AVGP: string;
    /**Last traded high.*/
    LTH: string;
    /**Percentage change in the stock price over the last 3 years.*/
    cl3yPerChange: string;
    /**Last traded low.*/
    LTL: string;
    /**Percentage change in the stock price over the last 3 months.*/
    cl3mPerChange: string;
    /**Price-to-earnings ratio consolidated.*/
    PECONS: number;
    /**30-day average of the stock price.*/
    "30DayAvg": string;
    /**Change in the stock price over the last 1 year.*/
    cl1yChange: string;
    /**Change in the stock price over the last 2 years.*/
    cl2yChange: string;
    /**Average quantity delivered over the last 5 days.*/
    AvgQtyDel_5day: null;
    /**Face Market Stock market Dividend Total sell Delivery Previous Date of the 52-week Percentage change in the stock price over the last 1 Main sector of the Last update Bombay Stock Exchange (BSE) Group Quantity Change in the stock price over the last 5 Last traded Market Value of the stock change over the last 1 Price-to-book Price-to-earnings Percentage change in the stock price over the last 6 Price change Total Change in the stock price over the last 6 Date of the stock price change over the last 1 Display Cash earnings per Average quantity traded over the last 5 Book value Time of data Best 5 Current price of the Previous closing Symbol of the Name of the Market Last update epoch time.*/
    FV: string;
    /**Market capitalization of the company.*/
    MKTCAP: number;
    /**Stock market ID.*/
    SMID: string;
    /**Dividend price.*/
    DIVPR: string;
    /**Total quantity of shares sold.*/
    tot_sell_qty: number;
    /**Delivery volume.*/
    DELV: string;
    /**Previous date.*/
    PREVDATE: string;
    /**Date of the 52-week low.*/
    "52LDate": string;
    /**Percentage change in the stock price over the last 1 week.*/
    cl1wPerChange: string;
    /**Main sector of the company.*/
    main_sector: string;
    /**Last update time.*/
    lastupd: string;
    /**Series of the stock.*/
    SERIES: string;
    /**Bombay Stock Exchange (BSE) ID.*/
    BSEID: string;
    /**Group name.*/
    GN: null|string;
    /**Quantity deliverable.*/
    QtyDeliverable: string;
    /**Change in the stock price over the last 5 years.*/
    cl5yChange: string;
    /**Last traded days.*/
    LDAYS: number;
    /**Market lot.*/
    MKT_LOT: null;
    /**Value of the stock change over the last 1 year.*/
    cl1yVal: string;
    /**Price-to-book ratio.*/
    PB: string;
    /**Price-to-earnings ratio.*/
    PE: number;
    /**Percentage change in the stock price over the last 6 months.*/
    cl6mPerChange: string;
    /**Price change consolidated.*/
    PCCONS: string;
    /**Total volume.*/
    TVOL: string;
    /**Change in the stock price over the last 6 months.*/
    cl6mChange: string;
    /**Date of the stock price change over the last 1 year.*/
    cl1yDt: string;
    /**Display type.*/
    DISPTYP: string;
    /**Cash earnings per share.*/
    CEPS: string;
    /**Average quantity traded over the last 5 days.*/
    AvgQtyTraded_5day: null;
    /**Book value consolidated.*/
    BVCONS: string|null;
    /**Time of data update.*/
    "1": string;
    /**Best 5 set.*/
    best_5_set?: any[];
    /**Current price of the stock.*/
    pricecurrent: string;
    /**Previous closing price.*/
    priceprevclose: string;
    /**Symbol of the company.*/
    symbol: string;
    /**Name of the company.*/
    company: string;
    /**Market state.*/
    market_state: "OPEN"|"CLOSED";
    /**Last update epoch time.*/
    lastupd_epoch: string;
}
interface ApiResponse3 {
    code: "200"|"201"|string;
    message: "Success"|string;
    data: CompanyData|null;
}



const commonError = new AssertionError({message:"unsuccessful api response"})
const moneyControlConfig:RequestInit = {    
  "headers": {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
    "accept-language": "en-US,en;q=0.9",
    "cache-control": "max-age=0",
    "sec-ch-ua-mobile": "?0",
    "sec-fetch-dest": "document",
    "sec-fetch-mode": "navigate",
    "sec-fetch-site": "none",
    "sec-fetch-user": "?1",
    "upgrade-insecure-requests": "1",
  },
  "referrerPolicy": "strict-origin-when-cross-origin",
  "body": null,
  "method": "GET"
}
export async function getScID(symbol:string):Promise<string>{
    let apiURL = "https://www.moneycontrol.com/mccode/common/autosuggestion_solr.php"
    apiURL += `?classic=true&query=${symbol}&type=1&format=json` 
    let response = await fetch(apiURL,moneyControlConfig)
    let autocomplete = await response.json() as AutoCompleteReponse[]
    if(autocomplete.length==0) throw commonError
    return autocomplete[0].sc_id

}
export async function getStockPrice(sc_id:string):Promise<number>{
    let apiURL = BASE_URL+`v1/stock/get-stock-price?scIdList=${sc_id}&scId=${sc_id}`
    let response = await fetch(apiURL)
    let info =  await response.json() as ApiResponse<CompanyInfo[]>
    if(info.success==0) throw commonError
    return parseFloat(info.data[0].lastPrice)
}

// export async function getQuote(symbol:string,fields:QuoteExtraFields[] = []){
//     let apiURL = "https://query1.finance.yahoo.com/v7/finance/quote?"
//     apiURL += `symbols=${symbol}.NS&fields=${fields.join(",")}&crumb=WJlcUAiO9I.&formatted=false&region=US&lang=en-US`
//     let response = await fetch(apiURL)
//     let info =  await response.json() as StockQuota
//     if(info.quoteResponse.error!=null) throw new AssertionError({message:info.quoteResponse.error})
//     return info.quoteResponse.result[0]
// }
export async function getChart(symbol:string,interval:ChartIntervalType,range:ChartRangeType){
    let apiURL = "https://query1.finance.yahoo.com/v8/finance/chart/"
    apiURL += `${symbol}.NS?interval=${interval}&range=${range}`
    let response = await fetch(apiURL)
    let info =  await response.json() as StockChart
    if(info.chart.error!=null) throw commonError
    return info.chart.result[0]
}

export async function getPriceFeed(sc_id:string){
    let apiURL = "https://priceapi.moneycontrol.com/pricefeed/nse/equitycash/"
    apiURL+=sc_id
    let response = await fetch(apiURL,moneyControlConfig)
    let info =  await response.json() as ApiResponse3
    if(info.data==null) throw commonError
    return info.data    
}
export type Duration = "D"|"W"|"M"
export type Indicator = "sma"|"indicators"|"crossover"
interface IndicatorValues {
    key: string;
    value: string;
    indication: string;
}
interface MarketIndicatorResponse{
    displayLock: "Y"|"N";
    proNote: string;
}
interface SmaData extends MarketIndicatorResponse{
    sma: IndicatorValues[]
}
interface indicatorsData extends MarketIndicatorResponse{
    indicators: any[]
}
interface crossoverData extends MarketIndicatorResponse{
    crossover: any[]
}
type IndicatorTypes = SmaData|indicatorsData|crossoverData
export async function getStockAnalysis(sc_id:string,duration:Duration="D",fields:Indicator="sma"){
    let apiURL = BASE_URL+"technicals/v2/analysis?"
    apiURL  = `scId=${sc_id}&dur=${duration}&fields=${fields}&deviceType=W`
    let response = await fetch(apiURL)
    let info =  await response.json() as ApiResponse<IndicatorTypes>
    if(info.success==0) throw commonError
    switch(fields){
        case "sma":
            let smadata = info as ApiResponse<SmaData> 
            return smadata.data.sma
        case "crossover":
            let cdata = info as ApiResponse<crossoverData>
            return cdata.data.crossover
        case "indicators":
            let idata = info as ApiResponse<indicatorsData>
            return idata.data.indicators
    }
}
/**
 * Represents data for a specific period.
 */
interface PeroidData {
    /** Indicates the period value. */
    value: string;
    /** Indicates the display value of the period. */
    displayValue: string;
    /** The URL for accessing detailed technical information for the specified period. */
    url: string;
    /** The URL for sharing technical analysis for the specified period. */
    shareUrl: string;
}

/**
 * Represents pivot level data.
 */
interface PivotLevel {
    /** The pivot point value. */
    pivotPoint: string;
    /** The first resistance level value. */
    r1: string;
    /** The second resistance level value. */
    r2: string;
    /** The third resistance level value. */
    r3: string;
    /** The first support level value. */
    s1: string;
    /** The second support level value. */
    s2: string;
    /** The third support level value. */
    s3: string;
}

/**
 * Represents pivot levels for different methods.
 */
interface PivotLevels {
    /** The type of pivot levels (e.g., Classic, Fibonacci, Camarilla). */
    key: string;
    /** An object containing pivot point and support/resistance level values. */
    pivotLevel: PivotLevel;
}

/**
 * Represents summary data for a sentiment analysis.
 */
interface Summary {
    /** Indicates the type of sentiment (e.g., Moving Average (MA), Technical Indicators, MA Crossovers, Historical Rating). */
    sentiments: string;
    /** The count of bearish indicators. */
    bearishCount: number;
    /** The count of bullish indicators. */
    bullishCount: number;
    /** The count of neutral indicators. */
    neutralCount: number;
    /** Indicates the overall sentiment indication. */
    indication: string;
    /** The URL for accessing detailed analysis for the specified sentiment. */
    detailUrl: string;
}

/**
 * Represents overall sentiment analysis data.
 */
interface Overall {
    /** The total count of bearish indicators across all sentiments. */
    totalBearish: number;
    /** The total count of bullish indicators across all sentiments. */
    totalBullish: number;
    /** The total count of neutral indicators across all sentiments. */
    totalNeutral: number;
    /** Indicates the overall sentiment indication. */
    indication: string;
}


/**
 * Represents the data structure of the API response.
 */
interface AnalysisResponse extends MarketIndicatorResponse {
        /** Indicates the current period (e.g., Daily, Weekly, Monthly). */
        currentPeriod: string;
        /** An array of period data objects containing details about each available period. */
        peroidData: PeroidData[];
        /** An array of pivot level objects containing pivot point and support/resistance level values for different pivot methods. */
        pivotLevels: PivotLevels[];
        /** An array of summary objects containing sentiment analysis details. */
        summary: Summary[];
        /** Contains overall sentiment analysis details. */
        overall: Overall;
        /** An array of Simple Moving Average (SMA) objects. */
        sma: IndicatorValues[];
        /** An array of Exponential Moving Average (EMA) objects. */
        ema: IndicatorValues[];
}

export async function getStockDetails(sc_id:string,duration:Duration="D"){
    let apiURL = BASE_URL+"technicals/v2/details?"
    apiURL  = `scId=${sc_id}&dur=${duration}&deviceType=W`
    let response = await fetch(apiURL)
    let info =  await response.json() as ApiResponse<AnalysisResponse>
    if(info.success==0) throw commonError
    return info.data
}

/**
 * Represents bar data for comparing values over time.
 */
interface BarData {
    /** The year of the data point. */
    year: string;
    /** The value for the corresponding year. */
    value: number;
    /** Tooltip text indicating the comparison with the previous period. */
    tooltipText: string;
    /** Tooltip value indicating the difference with the previous period. */
    tooltipValue: number;
}

interface EpsResponse{
        /** The name of the stock. */
        stockName: string;
        /** Text representing the trailing twelve months earnings per share (EPS) change percentage. */
        ttmEpsText: string;
        /** An array of bar data objects representing values over time. */
        barData: BarData[];
        /** Indicates the type of data (e.g., S for stock). */
        type: string;
};

export async function getEarningsPerShare(sc_id:string){
    let apiURL = BASE_URL+"v1/stock/financial/get-eps?"
    apiURL += `scId=${sc_id}&type=&ex=N`
    let response = await fetch(apiURL)
    let info =  await response.json() as ApiResponse<EpsResponse>
    if(info.success==0) throw commonError
    return info.data
}
/**
 * Represents graph data for a specific date.
 */
interface GraphData {
    /** The date associated with the data point. */
    date: string;
    /** The value for the corresponding date. */
    data: number;
}
/**Response structure for pb and pe */
interface PePbResponse {
    /** The name of the stock. */
    stockName: string;
    /** Indicates the type of data (e.g., S for stock). */
    type: string;
    /** An array of graph data objects representing values over time. */
    graphData: GraphData[];
    /** Text representing the value or characteristic of the data. */
    valueText: string;
}
export type PbPeType = ""|"C"|"S"
export async function getPriceToEarnings(sc_id:string,dataType:PbPeType=""){
    let apiURL = BASE_URL+"v1/stock/financial/graph/pe?"
    apiURL += `scId=${sc_id}&type=${dataType}&ex=N`
    let response = await fetch(apiURL)
    let info =  await response.json() as ApiResponse<PePbResponse>
    if(info.success==0) throw commonError
    return info.data
}
export async function getPriceToBook(sc_id:string,dataType:PbPeType=""){
    let apiURL = BASE_URL+"v1/stock/financial/graph/pb?"
    apiURL += `scId=${sc_id}&type=${dataType}&ex=N`
    let response = await fetch(apiURL)
    let info =  await response.json() as ApiResponse<PePbResponse>
    if(info.success==0) throw commonError
    return info.data
}
/**
 * Represents a single data point in the chart data.
 */
interface ChartDataPoint {
    /** The time associated with the data point. */
    time: number;
    /** The value associated with the data point. */
    value: number;
}

/**
 * Represents the details of the chart.
 */
interface ChartDetails {
    /** The width of the chart. */
    width: number;
    /** The height of the chart. */
    height: number;
    /** The update frequency of the chart data. */
    updateFrequency: number;
    /** The width of the chart for mobile devices. */
    mobileWidth: number;
    /** The height of the chart for mobile devices. */
    mobileHeight: number;
    /** The opening time of the market. */
    marketOpenTime: string;
    /** The closing time of the market for different exchanges. */
    marketCloseTime: {
        /** The closing time of the market for the NSE exchange. */
        NSE: string;
        /** The closing time of the market for the BSE exchange. */
        BSE: string;
    };
}

/**
 * Represents the chart data.
 */
interface PriceChartResponse {
    /** The start time of the chart. */
    chartStartTime: number;
    /** The end time of the chart. */
    chartEndTime: number;
    /** The current time. */
    currentTime: number;
    /** Indicates if the next call is expected. */
    nextCall: string;
    /** The update frequency of the chart data. */
    updateFrequency: number;
    /** The actual data points for the chart. */
    chartActulaData: ChartDataPoint[];
    /** The intra-day chart data points. */
    intraDayChartData: {time:number}
    /** The last time of the chart. */
    lastTime: number;
    /** The color of the chart line. */
    chartLineColor: string;
    /** The top color of the chart. */
    chartTopColor: string;
    /** The bottom color of the chart. */
    chartBottomColor: string;
    /** The details of the chart. */
    chartDetails: ChartDetails;
    /** The API URL for the chart data. */
    chartApiUrl: string;
    /** The ID of the stock. */
    stockId: string;
}

export async function getPriceChart(sc_id:string){
    let apiURL = "https://www.moneycontrol.com/mc/widget/stockdetails/getChartInfo?"
    apiURL += `classic=true&scId=${sc_id}&type=N` 
    let response = await fetch(apiURL,moneyControlConfig)
    let data =  await response.json() as PriceChartResponse
    if(data==null||data==undefined) throw commonError
    return data
}


const stockExchange = new NseIndia()
function parseDate(dateString:string) {
  const [day, month, year] = dateString.split('-');
  return new Date(parseInt(year), 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(month) / 3, parseInt(day));
}
// export async function getStockDetailsOf(symbol: string): Promise<[Stock,TimedStockData]>{
//     let details = await stockExchange.getEquityDetails(symbol)
//     return [{
//         id: generateNumberID(details.info.symbol),
//         name: details.info.companyName,
//         symbol: details.info.symbol,
//         industry: details.info.industry,
//         listingDate: parseDate(details.metadata.listingDate),
//         classOfShare: details.securityInfo.classOfShare,
//         faceValue: details.securityInfo.faceValue
//     },{
//         symbol: details.info.symbol,
//         prices: [],
//         lastPrice: details.priceInfo.lastPrice,
//         perChange: details.priceInfo.pChange,
//         valueChange: details.priceInfo.change
//     }]
// }
async function getStockInfo(symbol: string){
    const stockInfo = await getNSEStockInfo(symbol);
    return  {
        name: stockInfo.info.companyName,
        listing_date: stockInfo.metadata.listingDate,
        trading_segment: stockInfo.securityInfo.tradingSegment,
        face_value: stockInfo.securityInfo.faceValue,
        trading_status: stockInfo.securityInfo.tradingStatus,
        futures_and_options: stockInfo.info.isFNOSec,
        cash_segment: stockInfo.info.isCASec,
        securities_lending_and_borrowing_scheme: stockInfo.info.isSLBSec,
        debt_security: stockInfo.info.isDebtSec,
        suspended: stockInfo.info.isSuspended,
        exchange_traded_fund: stockInfo.info.isETFSec,
        delisted: stockInfo.info.isDelisted,
        municipal_bond: stockInfo.info.isMunicipalBond,
        top_10: stockInfo.info.isTop10,
        ...Object.fromEntries(Object.entries(stockInfo.industryInfo).map(([k,v])=>[k.toLowerCase(),v]))
    };
}

/**Convert StockDataPoint type got from API to TimedStockData type for normal use */
export function SDPtoTimedStock(data:StockDataPoint):TimedStockData{
    return {
        symbol: data.symbol,
        prices: [],
        lastPrice: data.ltp,
        perChange: data.perChange,
        valueChange: data.ltp-data.prev_price
    }
}
/**
 * Represents a single data point for a stock.
 */
interface StockDataPoint {
    /** The symbol of the stock. */
    symbol: string;
    /** The series of the stock. */
    series: string;
    /** The opening price of the stock. */
    open_price: number;
    /** The highest price of the stock during the trading period. */
    high_price: number;
    /** The lowest price of the stock during the trading period. */
    low_price: number;
    /** The last traded price (LTP) of the stock. */
    ltp: number;
    /** The previous closing price of the stock. */
    prev_price: number;
    /** The net change in price of the stock. */
    net_price: number;
    /** The quantity of trades for the stock. */
    trade_quantity: number;
    /** The turnover amount for the stock. */
    turnover: number;
    /** The market type of the stock. */
    market_type: string;
    /** The ex-dividend date for the stock. */
    ca_ex_dt: string;
    /** The purpose of the corporate action for the stock. */
    ca_purpose: string;
    /** The percentage change in price of the stock. */
    perChange: number;
}

/**
 * Represents the response for stock data.
 */
interface StockDatas<T> {
    data: T[];
    timestamp: string;
}
/**Convert ActiveStockData type got from API to TimedStockData type for normal use */
export function ASDtoTimedStockData(data:ActiveStockData): TimedStockData{
    return {
        symbol: data.symbol,
        prices: [],
        lastPrice: data.lastPrice,
        perChange: data.pChange,
        valueChange: data.lastPrice-data.previousClose
    }
}
/**
 * Represents data for each stock.
 */
interface ActiveStockData {
    /** The symbol of the stock. */
    symbol: string;
    /** The identifier of the stock. */
    identifier: string;
    /** The last traded price of the stock. */
    lastPrice: number;
    /** The percentage change in price of the stock. */
    pChange: number;
    /** The quantity traded of the stock. */
    quantityTraded: number;
    /** The total traded volume of the stock. */
    totalTradedVolume: number;
    /** The total traded value of the stock. */
    totalTradedValue: number;
    /** The previous closing price of the stock. */
    previousClose: number;
    /** The ex-date for corporate action of the stock. */
    exDate: string;
    /** The purpose of corporate action for the stock. */
    purpose: string;
    /** The 52-week high price of the stock. */
    yearHigh: number;
    /** The 52-week low price of the stock. */
    yearLow: number;
    /** The change in price of the stock. */
    change: number;
    /** The opening price of the stock. */
    open: number;
    /** The closing price of the stock. */
    closePrice: number;
    /** The highest price of the stock for the day. */
    dayHigh: number;
    /** The lowest price of the stock for the day. */
    dayLow: number;
    /** The timestamp of the last update time. */
    lastUpdateTime: string;
}

/**
 * Indices and Securities in NSE.
 */
interface IndicesAndSecurities {
    /**NIFTY 50 */
    NIFTY: StockDatas<StockDataPoint>;
    /**BANK NIFTY */
    BANKNIFTY: StockDatas<StockDataPoint>;
    /**NIFTY NEXT 50 */
    NIFTYNEXT50: StockDatas<StockDataPoint>;
    /**Securities > Rs 20 */
    SecGtr20: StockDatas<StockDataPoint>;
    /**Securities < Rs 20 */
    SecLwr20: StockDatas<StockDataPoint>;
    /**F&O Securities */
    FOSec: StockDatas<StockDataPoint>;
    /**All Securities */
    allSec: StockDatas<StockDataPoint>;
}
interface AnalysisResponse extends IndicesAndSecurities{
    legends: [keyof IndicesAndSecurities, string][]
}
export async function getTop(index:'gainers'|'loosers'){
	let response:AnalysisResponse = await stockExchange.getDataByEndpoint("/api/live-analysis-variations?index="+index)
    return {
        NIFTY:       response.NIFTY.data,
        BANKNIFTY:   response.BANKNIFTY.data,
        NIFTYNEXT50: response.NIFTYNEXT50.data,
        SecGtr20:    response.SecGtr20.data,
        SecLwr20:    response.SecLwr20.data,
        FOSec:       response.FOSec.data,
        allSec:      response.allSec.data
    }
}
export async function getTopByKey(index:'gainers'|'loosers',key:keyof IndicesAndSecurities){
	let response:StockDatas<StockDataPoint> = await stockExchange.getDataByEndpoint("/api/live-analysis-variations?index="+index+"&key="+key)
    return response.data
}
export async function getActiveSecurities(index:'volume'|'value'){
    let response:StockDatas<ActiveStockData> = await stockExchange.getDataByEndpoint('/api/live-analysis-most-active-securities?index='+index)
    return response.data
}
interface VolumeGainers {
    /** The symbol of the stock. */
    symbol: string;
    /** The name of the company. */
    companyName: string;
    /** The volume of the stock. */
    volume: number;
    /** The average volume for the first week. */
    week1AvgVolume: number;
    /** The percentage change in volume for the first week. */
    week1volChange: number;
    /** The average volume for the second week. */
    week2AvgVolume: number;
    /** The percentage change in volume for the second week. */
    week2volChange: number;
    /** The last traded price of the stock. */
    ltp: number;
    /** The percentage change in price of the stock. */
    pChange: number;
    /** The turnover of the stock. */
    turnover: number;
}

export async function getVolumeGainers(){
    let response:StockDatas<VolumeGainers> = await stockExchange.getDataByEndpoint('/api/live-analysis-volume-gainers')
    return response.data
}
/**
 * Represents data for each data point in the graph.
 */
type GraphDataPoint = [
    /** The timestamp of the data point. */
    number,
    /** The price at the data point. */
    number
]

interface NSEChartResponse {
    /** The identifier of the stock. */
    identifier: string;
    /** The name of the stock. */
    name: string;
    /** The array of graph data points. */
    grapthData: GraphDataPoint[];
    /** The closing price of the stock. */
    closePrice: number;
}

export async function getNSEPriceChart(symbol:string,preopen=false){
    let response:NSEChartResponse =  await stockExchange.getDataByEndpoint(`/api/chart-databyindex?index=${symbol}`+(preopen?"&preopen=true":""))
    return response.grapthData
}   
/**
 * Interface representing information about a security.
 */
interface SecurityData {
/**
 * Symbol used for trading.
 */
symbol: string;
/**
 * Name of the company.
 */
companyName: string;
/**
 * Trading series currently active.
 */
activeSeries: string[];
/**
 * Series for debt trading.
 */
debtSeries: string[];
/**
 * Indicates if the security is traded in Futures and Options (FNO) segment.
 */
isFNOSec: boolean;
/**
 * Indicates if the security is traded in Cash segment.
 */
isCASec: boolean;
/**
 * Indicates if the security is part of Securities Lending and Borrowing (SLB) scheme.
 */
isSLBSec: boolean;
/**
 * Indicates if the security is a debt security.
 */
isDebtSec: boolean;
/**
 * Indicates if trading in the security is suspended.
 */
isSuspended: boolean;
/**
 * Temporary suspended series for trading.
 */
tempSuspendedSeries: string[];
/**
 * Indicates if the security is an Exchange-Traded Fund (ETF).
 */
isETFSec: boolean;
/**
 * Indicates if the security is delisted from the exchange.
 */
isDelisted: boolean;
/**
 * International Securities Identification Number (ISIN).
 */
isin: string;
/**
 * Indicates if the security is a municipal bond.
 */
isMunicipalBond: boolean;
/**
 * Indicates if the security is in the top 10 of its category.
 */
isTop10: boolean;
/**
 * An identifier for the security.
 */
identifier: string;
}

/**
 * Interface representing metadata associated with a security.
 */
interface Metadata {
/**
 * Trading series.
 */
series: string;
/**
 * Symbol used for trading.
 */
symbol: string;
/**
 * International Securities Identification Number (ISIN).
 */
isin: string;
/**
 * Listing status of the security.
 */
status: string;
/**
 * Date when the security was listed.
 */
listingDate: string;
/**
 * Industry the company belongs to.
 */
industry: string;
/**
 * Timestamp of the last update.
 */
lastUpdateTime: string;
/**
 * Average price-to-earning ratio of a particular sector.
 */
pdSectorPe: number;
/**
 * Price-to-earnings (PE) ratio for the symbol.
 */
pdSymbolPe: number;
/**
 * Sector of the company.
 */
pdSectorInd: string;
}

/**
 * Interface representing surveillance details of a security.
 */
interface Surveillance {
/**
 * Surveillance details.
 */
surv: string;
/**
 * Description of surveillance.
 */
desc: string;
}

/**
 * Interface representing information about a security.
 */
interface SecurityInfo {
/**
 * Status of the security on the board.
 */
boardStatus: string;
/**
 * Current trading status.
 */
tradingStatus: string;
/**
 * Segment in which the security is traded.
 */
tradingSegment: string;
/**
 * Session number.
 */
sessionNo: string;
/**
 * Indicates if the security is part of Securities Lending and Borrowing (SLB) scheme.
 */
slb: string;
/**
 * Class of share.
 */
classOfShare: string;
/**
 * Indicates if the security has derivatives trading.
 */
derivatives: string;
/**
 * Surveillance information.
 */
surveillance: Surveillance;
/**
 * Face value of the security.
 */
faceValue: number;
/**
 * Size of the security issued.
 */
issuedSize: number;
}

/**
 * Interface representing details about statutory due diligence.
 */
interface SDDDetails {
/**
 * Auditor for statutory due diligence.
 */
SDDAuditor: string;
/**
 * Status of statutory due diligence.
 */
SDDStatus: string;
}

/**
 * Interface representing intraday high and low prices.
 */
interface IntraDayHighLow {
/**
 * Minimum price during the intraday.
 */
min: number;
/**
 * Maximum price during the intraday.
 */
max: number;
/**
 * Current price during the intraday.
 */
value: number;
}

/**
 * Interface representing weekly high and low prices.
 */
interface WeekHighLow {
/**
 * Minimum price during the week.
 */
min: number;
/**
 * Date of the minimum price during the week.
 */
minDate: string;
/**
 * Maximum price during the week.
 */
max: number;
/**
 * Date of the maximum price during the week.
 */
maxDate: string;
/**
 * Current price during the week.
 */
value: number;
}

/**
 * Interface representing pre-open market data.
 */
interface PreOpenMarket {
/**
 * Price during pre-open market.
 */
price: number;
/**
 * Quantity available for buying during pre-open market.
 */
buyQty: number;
/**
 * Quantity available for selling during pre-open market.
 */
sellQty: number;
/**
 * Indicates if Indicative Equilibrium Price (IEP) is present.
 */
iep?: boolean;
}

/**
 * Interface representing pre-open market data.
 */
interface PreOpenMarketData {
/**
 * Pre-open market data.
 */
preopen: PreOpenMarket[];
/**
 * At-the-open (ATO) buy and sell quantities.
 */
ato: { buy: number; sell: number };
/**
 * Indicative Equilibrium Price (IEP).
 */
IEP: number;
/**
 * Total traded volume during pre-open market.
 */
totalTradedVolume: number;
/**
 * Final price during pre-open market.
 */
finalPrice: number;
/**
 * Final quantity during pre-open market.
 */
finalQuantity: number;
/**
 * Timestamp of the last update.
 */
lastUpdateTime: string;
/**
 * Total buy quantity during pre-open market.
 */
totalBuyQuantity: number;
/**
 * Total sell quantity during pre-open market.
 */
totalSellQuantity: number;
/**
 * At-the-open (ATO) buy quantity.
 */
atoBuyQty: number;
/**
 * At-the-open (ATO) sell quantity.
 */
atoSellQty: number;
/**
 * Change in price during pre-open market.
 */
Change: number;
/**
 * Percentage change in price during pre-open market.
 */
perChange: number;
/**
 * Previous close price.
 */
prevClose: number;
}

/**
 * Interface representing price information of a security.
 */
interface PriceInfo {
/**
 * Last traded price.
 */
lastPrice: number;
/**
 * Change in price.
 */
change: number;
/**
 * Percentage change in price.
 */
pChange: number;
/**
 * Previous close price.
 */
previousClose: number;
/**
 * Opening price.
 */
open: number;
/**
 * Closing price.
 */
close: number;
/**
 * Volume Weighted Average Price (VWAP).
 */
vwap: number;
/**
 * Lower circuit price.
 */
lowerCP: string;
/**
 * Upper circuit price.
 */
upperCP: string;
/**
 * Price band percentage.
 */
pPriceBand: string;
/**
 * Base price.
 */
basePrice: number;
/**
 * Intraday high and low prices.
 */
intraDayHighLow: IntraDayHighLow;
/**
 * Weekly high and low prices.
 */
weekHighLow: WeekHighLow;
/**
 * Indicative Net Asset Value (iNAV).
 */
iNavValue: null|number;
/**
 * Indicates if iNAV is being checked.
 */
checkINAV: boolean;
}

/**
 * Interface representing information about the industry of a security.
 */
interface IndustryInfo {
    macro: string;
    sector: string;
    industry: string;
    basicIndustry: string;
}

/**
 * Interface representing comprehensive data about a security.
 */
interface NSEStockInfo {
info: SecurityData;
metadata: Metadata;
securityInfo: SecurityInfo;
/**
 * Details about statutory due diligence.
 */
sddDetails: SDDDetails;
priceInfo: PriceInfo;
industryInfo: IndustryInfo;
preOpenMarket: PreOpenMarketData;
}
  
export async function getNSEStockInfo(symbol:string):Promise<NSEStockInfo>{
    return stockExchange.getDataByEndpoint("/api/quote-equity?symbol="+symbol)
}   
/**
 * Represents the buy or sell order of a stock.
 */
interface Order {
    /** The price of the order. */
    price: number;
    /** The quantity of the order. */
    quantity: number;
}

/**
 * Represents the trade information of a stock.
 */
interface TradeInfo {
    /** The total traded volume of the stock. */
    totalTradedVolume: number;
    /** The total traded value of the stock. */
    totalTradedValue: number;
    /** The total market capitalization of the stock. */
    totalMarketCap: number;
    /** The free float market capitalization of the stock. */
    ffmc: number;
    /** The impact cost of the stock. */
    impactCost: number;
    /** The daily volatility of the stock. */
    cmDailyVolatility: string;
    /** The annual volatility of the stock. */
    cmAnnualVolatility: string;
    /** The market lot of the stock. */
    marketLot: string;
    /** The active series of the stock. */
    activeSeries: string;
}

/**
 * Represents the value at risk information of a stock.
 */
interface ValueAtRisk {
    /** The security value at risk. */
    securityVar: number;
    /** The index value at risk. */
    indexVar: number;
    /** The value at risk margin. */
    varMargin: number;
    /** The extreme loss margin. */
    extremeLossMargin: number;
    /** The adhoc margin. */
    adhocMargin: number;
    /** The applicable margin. */
    applicableMargin: number;
}

/**
 * Represents the delivery position of a stock.
 */
interface DeliveryPosition {
    /** The quantity traded of the stock. */
    quantityTraded: number;
    /** The delivery quantity of the stock. */
    deliveryQuantity: number;
    /** The delivery to traded quantity ratio of the stock. */
    deliveryToTradedQuantity: number;
    /** The series remarks of the stock. */
    seriesRemarks: string | null;
    /** The security-wise delivery position date. */
    secWiseDelPosDate: string;
}

interface NSETradeInfoResponse {
    /** Indicates if there are no block deals. */
    noBlockDeals: boolean;
    /** The list of bulk block deals sessions. */
    bulkBlockDeals: { name: string }[];
    /** The market depth order book of the stock. */
    marketDeptOrderBook: {
        /** The total buy quantity. */
        totalBuyQuantity: number;
        /** The total sell quantity. */
        totalSellQuantity: number;
        /** The buy orders. */
        bid: Order[];
        /** The sell orders. */
        ask: Order[];
        /** The trade information of the stock. */
        tradeInfo: TradeInfo;
        /** The value at risk information of the stock. */
        valueAtRisk: ValueAtRisk;
    };
    /** The security-wise delivery position of the stock. */
    securityWiseDP: DeliveryPosition;
}

export async function getNSEStockTradeInfo(symbol:string):Promise<NSETradeInfoResponse>{
    return stockExchange.getDataByEndpoint("/api/quote-equity?symbol="+symbol+"&section=trade_info")
}   
