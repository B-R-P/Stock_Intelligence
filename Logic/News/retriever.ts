import fetch from 'node-fetch';
import cheerio from 'cheerio';
import rssParser from 'rss-parser';
import { Article } from '../../types';
import { SentimentAnalyzer,classify } from './classification.js';
import { generateID } from '../util.js';
import { IdentifyStocks } from '../Stock/collection.js';
import {zipAsyncGenerators} from './utils.js'
export enum NewsAgencyNames{
	FIVEPAISA,
	THEHINDUBUSINESSLINE,
	LIVEMINT,
	ZEEBIZ,
	MONEYCONTROL
}

const rssURL = new Map<NewsAgencyNames,string[]>()
rssURL.set(NewsAgencyNames.FIVEPAISA,            [
	"https://www.5paisa.com/rss/news.xml",
])
rssURL.set(NewsAgencyNames.THEHINDUBUSINESSLINE, [
	"https://www.thehindubusinessline.com/markets/feeder/default.rss",
	"https://www.thehindubusinessline.com/companies/feeder/default.rss",
	"https://www.thehindubusinessline.com/markets/stock-markets/feeder/default.rss"

])
rssURL.set(NewsAgencyNames.LIVEMINT,             [
	"https://www.livemint.com/rss/companies",
])
rssURL.set(NewsAgencyNames.ZEEBIZ,               [
	"https://www.zeebiz.com/india-markets.xml",
])
rssURL.set(NewsAgencyNames.MONEYCONTROL,         [
	"http://www.moneycontrol.com/rss/MCtopnews.xml",
	"http://www.moneycontrol.com/rss/latestnews.xml",
	"http://www.moneycontrol.com/rss/mostpopular.xml",
	"http://www.moneycontrol.com/rss/business.xml",
	"http://www.moneycontrol.com/rss/buzzingstocks.xml",
	"http://www.moneycontrol.com/rss/marketreports.xml",
	"https://www.moneycontrol.com/rss/marketedge.xml",
	"https://www.moneycontrol.com/rss/marketoutlook.xml",
	"https://www.moneycontrol.com/rss/technicals.xml"
])

const ArticleArea = new Map<NewsAgencyNames,string>()
ArticleArea.set(NewsAgencyNames.FIVEPAISA,            'div.bodybnwrapper'          )
ArticleArea.set(NewsAgencyNames.THEHINDUBUSINESSLINE, 'div[itemprop="articleBody"]')
ArticleArea.set(NewsAgencyNames.LIVEMINT,             'div#mainArea'               )
ArticleArea.set(NewsAgencyNames.ZEEBIZ,               'div#fieldcontent'           ) 
ArticleArea.set(NewsAgencyNames.MONEYCONTROL,         'div#contentdata'            )

class NewsAgency{
	private declare articleArea:string;
	private declare URLs:string[];
	constructor(agency:NewsAgencyNames){
		this.articleArea = ArticleArea.get(agency) as string 
		this.URLs = rssURL.get(agency) as string[] 
	}
	//TODO: Refactor this function especially name
	async getArticleImageAndContent(url:string):Promise<[string,string]>{
		try{
			const response = await fetch(url)
			const $ = cheerio.load(await response.text());
			const imageUrl = $('meta[property="og:image"], meta[property="twitter:image"]').first().attr('content');
			return [imageUrl?imageUrl:"",$(this.articleArea).find('p').text()];
		} catch (error) {
			console.error(`[ERROR] On fetching ${url}:`, error);
			return ["",""]
		}
	}
	async *getNewsFeed():AsyncGenerator<rssParser.Item[],void,unknown>{
		for(const rssURL of this.URLs){
			const parser = new rssParser();
			const feed  = await parser.parseURL(rssURL)
			yield feed.items as rssParser.Item[]//!DANGER casting
		}
	}
}

export async function* getArticlesFrom(agencyName:NewsAgencyNames):AsyncGenerator<Article, void, unknown>{
    let agency = new NewsAgency(agencyName);
    for await (const feed of agency.getNewsFeed()) {
        for(const item of feed){
			let [image,content] = await agency.getArticleImageAndContent(item.link as string)
			if(item.content==undefined) continue
			yield {
				id:            generateID(item.link as string),
                url:           item.link as string ,
                title:         item.title as string,
                description:   item.contentSnippet as string,
                content:       content,
				sentiment:     SentimentAnalyzer(content),
				category:      classify(item.title+" "+item.contentSnippet+" "+content),
				image:         image,
				relatedStocks: IdentifyStocks(content),
                published:     new Date(item.isoDate as string)
            }
		}
    }
     
}

export const newsGenerators = [
	NewsAgencyNames.FIVEPAISA,
	NewsAgencyNames.LIVEMINT,
	NewsAgencyNames.THEHINDUBUSINESSLINE,
	NewsAgencyNames.LIVEMINT,
	NewsAgencyNames.ZEEBIZ,
	NewsAgencyNames.MONEYCONTROL
]

export async function* getAllArticles(): AsyncGenerator<Article,void,unknown>{
	let existingArticleIds:string[] = []
	for await(const newses of zipAsyncGenerators(newsGenerators.map(getArticlesFrom))){
		for(const news of newses){
			if(existingArticleIds.includes(news.id)) continue
			existingArticleIds.push(news.id)
			yield news
		}
	}
}