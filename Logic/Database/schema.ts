import { Prediction } from "types.js";
import { Categories } from "../News/NewsClasses.js";
import { pgTable, varchar,serial,timestamp,text,integer,real,primaryKey, boolean, pgEnum, json} from "drizzle-orm/pg-core";
const CategoryType = pgEnum("Category",Categories)
export const stockTable = pgTable('Stock Details', {
  id:                                      serial('id').primaryKey().notNull(),
  symbol:                                  varchar('symbol').unique().notNull(),
  Name:                                    varchar('name').notNull(),
  Listing_Date:                            varchar('listing_date').notNull(),
  Trading_Segment:                         varchar('trading_segment').notNull(),
  Face_Value:                              integer('face_value').notNull(),
  Trading_Status:                          varchar('trading_status').notNull(),
  Futures_and_Options:                     boolean('futures_and_options').notNull(),
  Cash_Segment:                            boolean('cash_segment').notNull(),
  Securities_Lending_and_Borrowing_Scheme: boolean('securities_lending_and_borrowing_scheme').notNull(),
  Debt_Security:                           boolean('debt_security').notNull(),
  Suspended:                               boolean('suspended').notNull(),
  Exchange_Traded_Fund:                    boolean('exchange_traded_fund').notNull(),
  Delisted:                                boolean('delisted').notNull(),
  Municipal_Bond:                          boolean('municipal_bond').notNull(),
  Top_10:                                  boolean('top_10').notNull(),
  macro:                                   varchar('macro').notNull(),
  sector:                                  varchar('sector').notNull(),
  industry:                                varchar('industry').notNull(),
  basicIndustry:                           varchar('basicindustry').notNull()
});

export const articleTable = pgTable('Article Details',{
  id:          varchar('id').primaryKey(),
  url:         varchar('URL').notNull(),
  title:       varchar('Title').notNull(),
  image:       varchar('imageurl').default('').notNull(),
  description: text('Description').notNull(),
  content:     text('Content').notNull(),
  sentiment:   real('sentimentScore').default(0.5).notNull(),
  category:    CategoryType('category').default("Unknown").notNull(),
  published:   timestamp('Published').defaultNow().notNull(),
})

export const StockArticleRelation = pgTable('Stock-Article Relation',{
  stockID:   integer('stock').references(()=>stockTable.id).notNull(),
  articleID: varchar('article').references(()=>articleTable.id).notNull()
},(table) => {
  return {
    pk: primaryKey({ columns: [table.stockID, table.articleID] })
  };
});

export const TimeRelatedData = pgTable('Timed Market Details',{
  Time: integer('unixtime').notNull(),
  stockId: integer('stock').references(()=>stockTable.id).notNull(),
  Last_Price: real('last_price').notNull(),
  Price_Change: real('price_change').notNull(),
  Percentage_Change: real('percentage_change').notNull(),
  Previous_Close: real('previous_close').notNull(),
  Open_Price: real('open_price').notNull(),
  Close_Price: real('close_price').notNull(),
  Volume_Weighted_Average_Price: real('volume_weighted_average_price').notNull(),
  Lower_Circuit_Price: real('lower_circuit_price').notNull(),
  Upper_Circuit_Price: real('upper_circuit_price').notNull(),
  Intraday_min: real('imin').notNull(),
  Intraday_max: real('imax').notNull(),
  Intraday_value: real('ivalue').notNull(),
  Indicative_Net_Asset_Value: real('indicative_net_asset_value'),
  Avg_Price_to_Earning_in_Sector: real('avg_price_to_earning_in_sector').notNull(),
},(table) => {
  return {
    pk: primaryKey({ columns: [table.Time, table.stockId] })
  };
})
export const Users = pgTable('User Details',{
  id:        serial('id').primaryKey(),
  email:     varchar('Email').notNull(),
  username:  varchar('Nickname').notNull().unique(),
  avatar:    varchar('avatarBlob').notNull(),
  name:      varchar("Name").notNull(),
  rankScore: integer("Rank Score").default(0).notNull()
})
export const PostTable = pgTable('Post Details',{
  id:          varchar('id').primaryKey(),
  author:      integer('author').references(()=>Users.id).notNull(),
  title:       varchar('title').notNull(),
  content:     text('content').notNull(),
  upvote:      integer('upvote').default(0).notNull(),
  publishedOn: timestamp('published',{mode: 'date'}).defaultNow().notNull()
})
export const PostStockRelation = pgTable('Post-Stock Relation',{
  postID:  varchar('post').references(()=>PostTable.id).notNull(),
  stockID: integer('stock').references(()=>stockTable.id).notNull()
}, (table) => {
  return {
      pk: primaryKey({ columns: [table.postID, table.stockID] }),
  };
})

export const customCategory = pgTable('Custom Categorized',{
  articleId: varchar('id').primaryKey().references(()=>articleTable.id),
  category: CategoryType('category').notNull()
})

export const userPrediction = pgTable('Community Prediction',{
  user: integer('UserID').references(()=>Users.id).notNull(),
  stock: integer('StockID').references(()=>stockTable.id).notNull(),
  time: timestamp('time',{mode:'date'}).notNull(),
  prediction: json('prediction').$type<Prediction['prediction']>().notNull()
})