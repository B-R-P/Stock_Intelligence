import { Html } from '@kitajs/html';
import '../alpine.js';
import '@kitajs/html/register.js';
import { getRelativeTime } from '../utils.js';
import { Article } from '../../types.js';

export default async function NewsCard(props:Html.PropsWithChildren<{news:Article}>){
    const getTitleColor = (news:Article)=> news.sentiment>0.5?"":"underline hover:no-underline"
    return (
        <a href={props.news.url} class="text-inherit underline-inherit">
            <div class="card-compact max-w-xs w-80 m-2">
    			<img class="w-full h-auto rounded-t-xl" src={props.news.image}></img>
    			<div class="card-body border-2 max-w-xs p-2">
                    <h4 class={['card-title',getTitleColor(props.news)]} safe>
                        {props.news.title}
                    </h4>
                    <p class="mt-1 text-gray-500 dark:text-gray-400" style='font-family: "Lexend Deca", sans-serif;' safe>
                        {props.news.description.substring(0,175)}...
                    </p>
                    <span class="flex justify-end">
                        <small class="text-gray-400" safe>{getRelativeTime(props.news.published)}</small>
                    </span>
    			</div>
    		</div>
        </a>
    )
}