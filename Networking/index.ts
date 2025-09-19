import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import router from './routingLogic.js';
import session from 'koa-session';
import cacheStore from './redisStore.js'
import Auth from './auth.js'
import logger from 'koa-logger'
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const app = new Koa();
app.use(logger())
app.use(bodyParser())
app.keys = ['05jPQSmUxNwYHg==']
app.use(session({store: cacheStore}, app))
Auth(app,router) // User Authentication
app.use(router.routes()); // Routes to different functions according to the path
app.use(router.allowedMethods()); // Respond Method Not Allowed
// Starting server
app.listen(PORT);
console.log("Listening PORT: " + PORT);
