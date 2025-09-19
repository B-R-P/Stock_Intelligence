import { Category } from "./Logic/News/NewsClasses.js";

/**Data related to News Articles */
export interface Article {
    id: string;
    url: string;
    title: string;
    image: string;
    description: string;
    content: string;
    sentiment: number;
    category: Category;
    relatedStocks: string[];
    published: Date;
}
export type CategorizedArticles = [Category,Article[]][]

/** Price at particular time */
export type PriceStamp = {
    value: number;
    time: Date;
};
// /** Time insensitive stock details */
// export interface Stock {
//     id: number;
//     /**Company Name */
//     name: string;
//     symbol: string;
//     industry: string;
//     /**the date on which the shares will be traded for the first time on an exchange */
//     listingDate: Date;
//     classOfShare: string;
//     /**It is the equity share capital divided by the number of outstanding shares */
//     faceValue:number;
// }
export interface Stock{
	id: number;
    symbol: string;
    General: {
      Name: string;
      Listing_Date: string;
      Trading_Segment: string;
      Face_Value: number;
      Trading_Status: string;
    };
    Tags: {
        Futures_and_Options: boolean;
        Cash_Segment: boolean;
        Securities_Lending_and_Borrowing_Scheme: boolean;
        Debt_Security: boolean;
        Suspended: boolean;
        Exchange_Traded_Fund: boolean;
        Delisted: boolean;
        Municipal_Bond: boolean;
        Top_10: boolean;
    };
    Industry: {
        /**Describes the overarching macroeconomic category or sector of the industry */
        macro: string;
        /**Specifies the specific sector within the macroeconomic category. */
        sector: string;
        /** Identifies the particular industry or primary activity within the sector. */
        industry: string;
        /**Refines the description further by specifying the core aspect or specialization within the industry.*/
        basicIndustry: string;
    };
}

/** Time sensitive stock details */
export interface TimedMarket{
    Time: number;
    stockId: number;
    Last_Price: number;
    Price_Change: number;
    Percentage_Change: number;
    Previous_Close: number;
    Open_Price: number;
    Close_Price: number;
    Volume_Weighted_Average_Price: number;
    Lower_Circuit_Price: string;
    Upper_Circuit_Price: string;
    Intraday: {
        min: number;
        max: number;
        value: number;
    };
    Weelkly: {
        min: number;
        minDate: string;
        max: number;
        maxDate: string;
        value: number;
    };
    Indicative_Net_Asset_Value: number | null;
    Avg_Price_to_Earning_in_Sector: number|"NA";
}
/** User Details */
export interface User {
    id: number;
    /**Display Name */
    name: string;
    email:string;
    /**Nickname from passport.js */
    username: string;
    /**Image url of avatar */
    avatar: string;
    /**Rank score of the User */
    rankScore: number;
}
/**Details of community posts */
export interface Post {
    id: string;
    title: string;
    content: string;
    author: User;
    upvote: number;
    publishedOn: Date;
    /**Stocks tagged with the post */
    relatedStocks: string[];
}

export interface Auth0User{
    id:string;
    nickname:string;
    picture: string;
    displayName: string;
    emails: {value:string}[]
}
export type TimedStockData = { /// TODO: Refactor later
    symbol: string; 
    prices: number[]; 
    lastPrice: number; 
    perChange: number; 
    valueChange: number;
 }

export type Prediction = {
    user: User;
    stockID: number
    time: Date
    prediction: {
        time: number;
        value: number;
    }[]
}