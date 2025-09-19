import Koa, { Context, Next } from 'koa'
import passport from 'koa-passport'
import Router from 'koa-router'
import { checkUser } from '../Logic/Community/User.js';
import  Auth0Strategy  from 'passport-auth0'

const AUTH0_DOMAIN = 'dev-brp.us.auth0.com'
const AUTH0_CLIENT_ID = 'BtOTXhQBmMX7YsSHg1rMZNrP7X4zIHmB'
const AUTH0_CLIENT_SECRET = process.env.AUTH0_CLIENT_SECRET

// User Authentication
let auth0Strategy = new Auth0Strategy({
  domain: AUTH0_DOMAIN,
  clientID: AUTH0_CLIENT_ID,
  clientSecret: AUTH0_CLIENT_SECRET,
  callbackURL: 'http://localhost:3000/callback',
  passReqToCallback: true
},
  function (_req, _accessToken, _refreshToken, _extraParams, profile, done) {
    return done(null, profile);
  } 
);
passport.use(auth0Strategy);
// Don't know why it use used. Otherwise error in user serilization

passport.serializeUser(function(user, cb) {
  process.nextTick(function() {
    cb(null, user);
  });
});

passport.deserializeUser(function(user:any, cb) {
  process.nextTick(function() {
    return cb(null, user);
  });
});
/**Store return url in session */
const storeRedirect = async(ctx:Context,next:Next)=>{
  if(ctx.session !=null && ctx.request.query.returnTo!=undefined)
    ctx.session.returnTo = ctx.request.query.returnTo
  return next()
}
/**Redirect to return url in session */
const returnBack = (ctx:Context)=>{
  if(ctx.session==null) return
  if(ctx.session.returnTo!=undefined){
    ctx.redirect(ctx.session.returnTo)
    delete ctx.session.returnTo
    return 
  }
} 
const userChecking = async (ctx:Context,next:Next)=>{
  if(ctx.isUnauthenticated()) return ctx.redirect('/login')
  ctx.redirect('/')
  if(ctx.session==null) return next()
  ctx.session.userDetails = await checkUser(ctx.state.user)
  return next()
}
/**Add passport.js user authentication */
export default (app:Koa,router:Router)=>{
  router.get('/login', 
    storeRedirect,
    passport.authenticate('auth0', {
        scope: ['openid','email','profile']
    }))
  router.get('/callback', 
    passport.authenticate('auth0'),
    userChecking,
    returnBack
  );
  router.get('/logout',async (ctx)=>{
    await ctx.logout()
    // Destroying session
    ctx.session=null 
    if(ctx.sessionOptions!=undefined)
      ctx.sessionOptions.maxAge = 0
    return ctx.redirect('/')
  })
  app.use(passport.initialize());
  app.use(passport.session())
  app.use(passport.authenticate('session'));
}