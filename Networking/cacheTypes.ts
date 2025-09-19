import { NewsAgencyNames } from "Logic/News/retriever";
import { IndexContentsType } from "UI/indexPage.js"
import { stockDetails } from "UI/stockPage"
type Dict<K extends string | number | symbol, V> = {
    [k in K]: V;
};
//TODO: Tempfix
export type CacheTypes = {[key:string]:any}
// {	index: IndexContentsType,
// 	stock: stockDetails,
// 	lastArticles: Dict<NewsAgencyNames,number>
// };