import { Categories } from "../Logic/News/NewsClasses.js";
import { addArticleCategory, addPrediction, savePost } from "../Logic/Database/dbObjectMapping.js";
import { Context } from "koa";
import { ZodError, z } from "zod";
import { User } from "types.js";
import { generateID } from "../Logic/util.js";
import {zJSONParse} from './util.js'
import {company_suggest, symbol_suggest} from '../Logic/Stock/collection.js'
import { search_completion as SearchCompletionUI } from "../UI/components/Navbar.js";
// HTTP Status Codes
const BAD_REQUEST = 400;
const SUCCESS = 200;
const SERVER_ERROR = 500;
let new_category_type = z.object({
    category: z.enum(Categories),
    articleId: z.string()
})
export async function new_category(ctx:Context){
    let b = new_category_type.parse(ctx.request.body)
    try{
        await addArticleCategory(b)
        ctx.body="<p class='text-green-700 font-semibold text-lg'>Submitted</p>"
        ctx.status=SUCCESS    
    }catch(err){
        if(err instanceof z.ZodError){
            ctx.body=`Error: <p class='text-red-700 text-sm'>${JSON.stringify(err.message)}</p>`
            ctx.status=BAD_REQUEST
            return
        }
        ctx.body=`Error: <p class='text-red-700 text-sm'>${JSON.stringify(err)}</p>`
        ctx.status=SERVER_ERROR
    }
}
let new_post_type = z.object({
    title: z.string(),
    content: z.string(),
    stocks: z.array(z.string()).or(z.string())//TODO: Check is stocks are valid
})
export async function newPost(ctx:Context){
    let b = new_post_type.parse(ctx.request.body)
    let user = ctx.session?.userDetails as User|undefined|null
    if(!user){
        ctx.status=BAD_REQUEST
        ctx.body="Error: Authentication Required"
        return
    }
    let post = {
        id: generateID(user.name+b.title),
        title: b.title,
        content: b.content,
        author: user,
        upvote: 0,
        publishedOn: new Date(),
        relatedStocks: Array.isArray(b.stocks)? b.stocks:[b.stocks]
    }
    try{
        await savePost(post)
    }catch(err){
        ctx.status=SERVER_ERROR
        ctx.body = JSON.stringify(err)
        return
    }
    ctx.status=SUCCESS
}
const upvote_type = z.object({
    stockID:z.number()
})
export async function upVote(ctx:Context){
    let b = upvote_type.parse(ctx.request.body)
    let user = ctx.session?.userDetails as User|undefined|null
    if(!user){
        ctx.status=BAD_REQUEST
        ctx.body="Error: Authentication Required"
        return
    }

}
const highchart_data = z.array(z.object({
    x:z.number(),
    y:z.number(),
    draggable:z.boolean(),
    changed: z.literal(true)
}))
const prediction_type = z.object({
    stockID: z.string().refine(i=>!(isNaN(parseInt(i))),"Invalid Stock ID"),
    highchart: z.string()
                .transform(zJSONParse)
                .pipe(highchart_data)
})

export async function prediction(ctx:Context){
    try{
        let p = prediction_type.parse(ctx.request.body)
        let user = ctx.session?.userDetails as User|undefined|null
        if(!user){
            ctx.status=BAD_REQUEST
            ctx.body="Error: Authentication Required"
            return
        }
        if(p.highchart.length!=0){
            await addPrediction({
                stockID: parseInt(p.stockID),
                user: user,
                time: new Date(),
                prediction: p.highchart.map(v=>{
                    return {value:v.y,time:v.x}
                })
            })
        }
    }catch(error){
        console.log(ctx.request.body)
        if(error instanceof ZodError){
            console.log(error.message)
        }
        return
    }
    
   
    
}
function removeDuplicateTuples(array:[string,string][]):[string,string][] {
    // Use a Set to store unique tuples
    const tupleSet = new Set(array.map(a=>{
        return JSON.stringify(a)
    
    }));
    
    // Convert Set back to an array of tuples
    const uniqueArray = Array.from(tupleSet).map(a=>{
        return JSON.parse(a)
    });
    
    return uniqueArray;
  }
const search_complete_type = z.object({
    search:z.string()
})
export async function search_completion(ctx:Context){
    let b;
    // try{
        b = search_complete_type.parse(ctx.request.body)
    // }catch(err){
    //     console.log(ctx.request.body)
    //     return
    // }
    let suggestions = [] as [string,string][]
    
    if(!b.search.includes(' '))
        suggestions=suggestions.concat(symbol_suggest(b.search,3))
        
        suggestions = suggestions.concat(company_suggest(b.search) as [string,string][])
    ctx.body = await SearchCompletionUI(removeDuplicateTuples(suggestions.slice(0,5)))
    ctx.status = SUCCESS 
}   