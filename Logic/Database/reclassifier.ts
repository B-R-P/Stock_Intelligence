import {db} from './dbManager.js'
import { articleTable } from './schema.js';
import {classify} from '../News/classification.js'
import { eq, or, sql } from 'drizzle-orm';
const iterator = await db.select({
    id:articleTable.id,
    content:articleTable.title,
    category:articleTable.category
}).from(articleTable).where(or(sql`TRIM(${articleTable.content}) = ''`,eq(articleTable.category,'Unknown')))

for(let data of iterator){
    if(data.content.trim().length==0) continue
	let category = classify(data.content)
	let existing = data.category 
    if(category!=existing){
        await db
            .update(articleTable)
            .set({category:category})
            .where(eq(articleTable.id,data.id))
        console.log(`${existing} => ${category}`)
    }
}
console.log('Completed')