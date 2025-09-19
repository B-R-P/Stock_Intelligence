import {readFileSync} from 'fs'
import path from 'path';
import {CompanySearch,SymbolComplete} from './searchcomplete.js'
const current_dir = process.cwd()
const stockList: { [id: string] : string; } = JSON.parse(readFileSync(path.resolve(current_dir,'./Logic/Stock/stocks.json'),'utf-8'))

//TODO: Make it efficient
export function IdentifyStocks(news:string): string[] {
	let result:Set<string> = new Set()
	for(let [symbol,name] of Object.entries(stockList)){
		if(news.toLowerCase().includes(name.toLowerCase()))
			result.add(symbol)
	}
	return Array.from(result)
}
export function IdentifyStocksLoc(news:string) {
	let result:[number,number][] = []
	let pos
	for(let name of Object.values(stockList)){
		pos = news.indexOf(name)
		if(pos!=-1)
			result.push([pos,pos+name.length])
	}
	return result
}
let company_predictor = new CompanySearch()
company_predictor.train.bind(company_predictor)(Object.values(stockList))
export const company_suggest = (prefix:string) => company_predictor.search(prefix).map(c=>{
	for(let [symbol,name] of Object.entries(stockList))
		if(name===c)
			return [symbol,name] as [string,string]
	return null
}).filter(v=>v!==null)
let symbol_predictor = new SymbolComplete(Object.keys(stockList))
export const symbol_suggest = (prefix:string,n:number) => symbol_predictor.suggest(prefix,n).map(s=>[s.toUpperCase(),stockList[s.toUpperCase()]] as [string,string])