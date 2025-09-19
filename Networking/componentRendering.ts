import {Context} from 'koa'
import {componentDictionary} from '../UI/componentGenerator.js'
import { Retriever } from './ModelRetriever.js';
import {cache} from './cacheLayer.js'
// HTTP Status Codes
const BAD_REQUEST = 400;
const SUCESSS = 200;
const SERVER_ERROR = 500;

export default async function(ctx:Context){
    ctx.type = "html"
    let componentName = ctx.params.name
    if(!(componentName in componentDictionary)){
        ctx.body = `Unknown Component: ${componentName}`
        ctx.status = BAD_REQUEST
        return
    }
    let [component,propGen] = componentDictionary[componentName]
    const awaitedObjectEntries = Object.entries(propGen)
                            .map(async ([key,value])=>[
                                key,
                                value instanceof Retriever
                                ?await cache.getCacheOrRetreiveData(componentName+'-'+key,()=>value.getValue())
                                :value
                            ])
    try{
        const prop = Object.fromEntries(await Promise.all(awaitedObjectEntries))
        ctx.body = await component(prop)
        ctx.status = SUCESSS
    }catch(err){
        ctx.type = "json"
        ctx.body = JSON.stringify(err)
        ctx.status = SERVER_ERROR
    }
}