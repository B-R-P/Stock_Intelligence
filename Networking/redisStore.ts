import { stores } from 'koa-session'
import {cache} from './cacheLayer.js'
const redisClient = cache.client
let redisStore:stores =  {
    get: (key:string,maxAge:number,data:{rolling:boolean})=>{
      let value = redisClient.get<Parameters<stores['set']>[0]>(key)
      if(data.rolling){
        redisClient.setex(key,maxAge,value)
      }
      return value
    },
    set: (key:string,sess,maxAge,_data)=>{
      // TODO: Consider data
      if(typeof maxAge == 'number')
        return redisClient.setex(key,maxAge,sess)
      return redisClient.set(key,sess)
    },
    destroy: (key:string)=> redisClient.del(key)
}

export default redisStore