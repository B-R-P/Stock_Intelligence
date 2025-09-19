import { createClient,VercelKV } from "@vercel/kv";
import {CacheTypes} from './cacheTypes.js'
// import dotenv from 'dotenv';
// dotenv.config({path:"./redis.env"});
const defaultExpirationTime= Math.floor(1.1*60)//seconds
/**For Cache Management */
export class Cache{
	public client:VercelKV;
	private cacheExpirationTime:number;
	constructor(flushFirst=false,expirationTime=defaultExpirationTime){
		this.cacheExpirationTime = expirationTime
		this.client = createClient({
			url:   process.env.CACHE_REST_API_URL||"",
			token: process.env.CACHE_REST_API_TOKEN||"",
		});
		if(flushFirst){
			this.client.flushall()
		}
	}
	/**Clear all data in cache */
	flush(){ return this.client.flushall()}
	/**Set a value to cache */
	async setCache<T extends keyof CacheTypes>(key: T, content: CacheTypes[T]){
		await this.client.set(key as string,content,{ex:this.cacheExpirationTime})
	}
	/**Get a value from cache */
	async getCache<T extends keyof CacheTypes>(key: T){
		return this.client.get<CacheTypes[T]>(key as string)
	}
	/** Get cache if exist otherwise call retriever and return it's value.
	 * If storeNew is true value from retriever is cached
	 */
	async getCacheOrRetreiveData<T extends keyof CacheTypes>(key: T,retriever:()=>Promise<CacheTypes[T]>,storeNew:boolean=true){
		let value = await this.getCache(key)
		console.log(`[Cache] Type: ${key} Used: ${value!=null}`)
		if(value==null){
			value = await retriever()
			if(storeNew) this.setCache(key,value)
		}
		return value
	}
}

export const cache = new Cache(false,3*60)
