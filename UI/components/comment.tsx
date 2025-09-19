import '@kitajs/html/register';//JSX for plain HTML
import '@kitajs/html/htmx'
import '../alpine'
import {Post} from "../../types";
const $ = JSON.stringify 

function getColor(score:number):string{
         if(score<10) return "#A9A9A9"
    else if(score<30) return "#ADD8E6"
    else if(score<50) return "#CD7F32"
    else if(score<75) return "#C0C0C0"
    else              return "#FFD700"
}
export function renderPost(post:Post){
    return  (
        <div>
            <div class="postHeader">
                {/* Change 0 to rank from author*/}
                <span style={{color:getColor(0)}} safe>
                    {post.author}
                </span>
                <span safe>{post.title}</span>
            </div>
            <div class="postContent" safe>
                {post.content}
            </div>
            <div safe>
                Published on {post.publishedOn.toString()}
            </div>
            <div>⬆️Vote {post.upvote}</div>
        </div>
    )
}   
export function renderNewPost(authorID:number){
    return (
        <form hx-post='/addNewPost' hx-include={$({author:authorID})}>
            <div>
                <span>Title</span>
                <span>
                    <input type="text" id="title"/>
                </span>
            </div>
            <input type="textarea" id="content"/>
            <button type="submit">Post</button>
        </form>
    )
}