import type { ServerResponse, IncomingMessage } from 'http';
import {checker} from "./News/activeRetriever.js"
type VercelRequestQuery = { [key: string]: string | string[] };
type VercelRequestCookies = { [key: string]: string };
type VercelRequestBody = any;
type VercelRequest = IncomingMessage & {
  query: VercelRequestQuery;
  cookies: VercelRequestCookies;
  body: VercelRequestBody;
};

type VercelResponse = ServerResponse & {
  send: (body: any) => VercelResponse;
  json: (jsonBody: any) => VercelResponse;
  status: (statusCode: number) => VercelResponse;
  redirect: (statusOrUrl: string | number, url?: string) => VercelResponse;
};
export default async function handler(req:VercelRequest, res:VercelResponse) {
    let agencies = checker()
    let left = agencies.length
    for await(const _ of agencies){
        console.log(`[DEBUG]: ${--left} agencies left`)
    }
    return res.status(200)
}