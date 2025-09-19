import { Context } from 'koa'
import './alpine.js'
import '@kitajs/html/register.js'

export async function redirectPage(_ctx:Context){
    return <>
        Not logged in
        <br></br>
       <a href="/login"> Click here to login</a> 
    </>
}