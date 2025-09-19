import Boilerplate from './boilerplate.js'
import './alpine.js'
import '@kitajs/html/register.js'
import { User } from '../types.js'
export async function loggedInPage(user:User){
    return (
        <Boilerplate title="User Profile">
            <img src={user.avatar} alt="" />
            <span><b safe>{user.name}</b></span>
            <p>{user.email}</p>
            <p safe>@{user.username}</p>
            <p> ID: {user.id}</p>
        </Boilerplate>
    )
}

