import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

const dbPassword = process.env.DATABASE_PASSWORD
const dbPORT = 6543
const connectionString = `postgres://postgres.fipqlwbuixrjbanayagq:${dbPassword}@aws-0-ap-south-1.pooler.supabase.com:${dbPORT}/postgres`
// Disable prefetch as it is not supported for "Transaction" pool mode
const client = postgres(connectionString, { prepare: false })
export const db = drizzle(client); 
