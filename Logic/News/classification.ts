import {Category,dataset} from './NewsClasses.js'
// import { Article } from '../../types'
import {gzipSync} from 'zlib';
import Sentiment from 'sentiment'
function text_similarity(text1:string,text2:string):number{
    const compressedText1 = gzipSync(text1).length
    const compressedText2 = gzipSync(text2).length
    const combined        = gzipSync(text1+text2).length
    return 1 - (
        (combined-Math.min(compressedText1,compressedText2))
        /
        Math.max(compressedText1,compressedText2)
    )
}
export function classify(text:string):Category{
    let result:Category = "Unknown"
    if(text.trim().length==0) return result
    text = text.toLowerCase()
    let scoreboard:Map<Category,number> = new Map()
    for (const [category, samples] of Object.entries(dataset)) {
        if(samples.length==0) continue
        let total_score = (<string[]>samples).reduce((a: number,sample: string)=>a+text_similarity(text,sample),0)
        let avg_score = total_score/samples.length
        scoreboard.set(category as Category,avg_score)
    }
    let max_score = 0
    for(const [category,score] of scoreboard){
        if(score>max_score){
            max_score = score
            result = category
        }
    }
    return result
}
export function classification_score(text:string):[Category, number][]{
    let scoreboard:[Category, number][] = []
    if(text.trim().length==0) return scoreboard
    text = text.toLowerCase()
    for (const [category, samples] of Object.entries(dataset)) {
        if(samples.length==0) continue
        let total_score = (<string[]>samples).reduce((a: number,sample: string)=>a+text_similarity(text,sample),0)
        let avg_score = total_score/samples.length
        scoreboard.push([category as Category,avg_score])
    }
    return scoreboard
}


// export function categorize(articles:Article[]):Map<Category,Article[]>{
//     let result = new Map()
//     for(const article of articles){
//         let category = classify(article.description+article.content)
//         if(result.has(category)){
//             result.get(category)?.push(article)
//         }else{
//             result.set(category,[article])
//         }
//     }
//     return result
// }

const sentiment = new Sentiment();
// Comparitive ranges from -5 to +5
export const SentimentAnalyzer  = (content:string) => (sentiment.analyze(content).comparative + 5)/10