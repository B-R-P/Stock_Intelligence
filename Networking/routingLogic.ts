import {Context, Next} from 'koa'
import Router from 'koa-router';
import {developerPage, indexPage,restrictedPage, stockPage} from './pageRendering.js'
import { newPost, new_category,prediction, search_completion } from "./serverFunctions.js";
import componentRenderer from './componentRendering.js'
import {readFileSync} from 'fs'
import path from 'path';
// HTTP Status Codes
const BAD_REQUEST = 400;
const SUCESSS = 200;
const SERVER_ERROR = 500;

function serveTemplate(template:(ctx:Context)=>Promise<string>){
    // TODO: Avoid sending full context to template
    return async (ctx:Context)=>{
        try{
            ctx.type = "html"
            ctx.body = await template(ctx)
            ctx.status = SUCESSS
        }catch(err){
            ctx.type = "json"
            ctx.body = JSON.stringify(err)
            ctx.status = SERVER_ERROR
            console.error(err)
        }
    }
}
function serveStaticFile(p:string){
    return async (ctx:Context)=>{
        try{
            ctx.type = p.split('.').pop()||'html'
            ctx.body = readFileSync(path.resolve(process.cwd(),p))
            ctx.status = SUCESSS
        }catch(err){
            ctx.type = "json"
            ctx.body = JSON.stringify(err)
            ctx.status = SERVER_ERROR
            console.error(err)
        }
    }
}

const requiresAuth = async (ctx:Context,next:Next)=>{
    if(ctx.isAuthenticated()) {
        return next()
    }
    return ctx.redirect('/login?returnTo='+ctx.url||'/')
}
const router = new Router()

router
    .head('/',ctx=>ctx.status=SUCESSS)
    .get("/",serveTemplate(indexPage))
    .get('/restricted',requiresAuth,serveTemplate(restrictedPage))
    .get('/stock/:stock',serveTemplate(stockPage))
    .get('/component/:name',componentRenderer)
    .get('/developer',serveTemplate(developerPage))
    .get('/favicon.ico',serveStaticFile('./favicon.ico'))
    .get('/logo.png',serveStaticFile('./logo.png'))
    .post('/search',search_completion)
    .post('/new_category',new_category)
    .post('/newPost',newPost)
    .post('/prediction',prediction)

export default router