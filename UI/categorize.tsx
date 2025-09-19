import '@kitajs/html/register.js'
import Boilerplate from './boilerplate.js'
import { Article } from 'types'
import { Category } from 'Logic/News/NewsClasses'
async function HighlighStock(props:Html.PropsWithChildren<{content:string,indices:[number,number][]}>){
    let indices = props.indices
    let content = props.content
    let tokens = []
    let p = 0
    for(let [start,end] of indices){
        tokens.push(content.slice(p,start))
        tokens.push(<mark safe>{content.slice(start,end)}</mark>)
        p=end
    }
    tokens.push(content.slice(p))
    return <p>{tokens.join(" ")}</p>
}
const $ = JSON.stringify
export type cateogizeContent = { 
    stock: [number, number][];
    article: Article;
    category_scores: [Category, number][] 
}
export default async function catPage({stock,article,category_scores}:cateogizeContent){
    return <Boilerplate title="Developer console">
        <label for="select_category" class="block text-sm font-medium mb-2 dark:text-white">News Category</label>
        <select
            name='category'
            id="select_category"
            class="py-2 px-3 pe-9 block w-full border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
        >
            {
                category_scores
                .sort((a,b)=>b[1]-a[1])//Descending order
                .map(([category,_])=>
                    <option value={category}>
                        {category}
                    </option>
                )
            }
        </select>
        <button 
            hx-post='/new_category'
            hx-vals={$({articleId:article.id})}
            hx-include='#select_category'
            hx-indicator='#state'
            hx-target='this'
            hx-disabled-elt="this"
            hx-swap='outerHTML'
            class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
        >Submit</button>
        <p class="font-semibold text-md htmx-indicator" id="state">Submitting...</p>
        <h2 class="font-bold text-xl">{article.title}</h2>
        <p safe class="text-gray-500">{article.description}</p>
        <div class="flex items-center">
        {article.relatedStocks.map(t=><span class="px-2 py-1 border text-gray-800 text-xs font-semibold rounded-full">{t}</span>)}
        </div>

        <hr />
        {await <HighlighStock content={article.content} indices={stock}/>}
    </Boilerplate>
}