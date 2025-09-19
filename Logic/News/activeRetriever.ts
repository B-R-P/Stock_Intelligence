import { getArticlesFrom, newsGenerators } from './retriever.js'
import { getArticleIds, saveArticle } from '../Database/dbObjectMapping.js';
import { Article } from 'types';
const articleIDs = await getArticleIds()
async function checkArticle(generator:AsyncGenerator<Article, void, unknown>){
    for await(const news of generator){
        // Expecting last article at first of generator
        if(news.id in articleIDs) break//TODO: fix for other feed in same agency
        try{
            await saveArticle(news)
        }catch(err){
            console.log("[ERROR]: Can't save article in database: ",err)
            break        
        }
        console.log(`[DEBUG]: ${news.title} saved`)
        articleIDs.push(news.id)
    }
}
const defaultInterval = 6*60*1000// 6 min
export function checker(){
    return newsGenerators
        .map(agency=>
            checkArticle(getArticlesFrom(agency))
            .catch(console.error)
        )
}
export default class articleListener{
    private declare listener:NodeJS.Timeout
    constructor(startNow=true,intervalMS:number=defaultInterval){
        this.listener = setInterval(this.checker,intervalMS) 
        if(startNow){this.checker()}
    }
    private checker(){
        console.log("[PERIODIC]: Checking articles")
        //TODO: Refactor
        checker()
    }
    stop(){
        clearInterval(this.listener)
    }

} 