-- Migration for creating the "Stock Details" table
CREATE TABLE IF NOT EXISTS "Stock Details" (
  "id" SERIAL PRIMARY KEY,
  "companyName" VARCHAR NOT NULL,
  "Symbol" VARCHAR NOT NULL,
  "Industry" VARCHAR NOT NULL,
  "listingDate" TIMESTAMP NOT NULL,
  "classOfShare" VARCHAR NOT NULL,
  "faceValue" REAL NOT NULL
);

-- Migration for creating the "Article Details" table
CREATE TABLE IF NOT EXISTS "Article Details" (
  "id" VARCHAR PRIMARY KEY,
  "URL" VARCHAR NOT NULL,
  "Title" VARCHAR NOT NULL,
  "imageurl" VARCHAR DEFAULT '' NOT NULL,
  "Description" TEXT NOT NULL,
  "Content" TEXT NOT NULL,
  "sentimentScore" REAL DEFAULT 0.5 NOT NULL,
  "category" VARCHAR DEFAULT 'Unknown' NOT NULL,
  "Published" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Migration for creating the "Stock-Article Relation" table
CREATE TABLE IF NOT EXISTS "Stock-Article Relation" (
  "stock" INTEGER NOT NULL REFERENCES "Stock Details" ("id"),
  "article" VARCHAR NOT NULL REFERENCES "Article Details" ("id"),
  PRIMARY KEY ("stock", "article")
);

-- Migration for creating the "TimeRelated" table
CREATE TABLE IF NOT EXISTS "TimeRelated" (
  "stock" INTEGER REFERENCES "Stock Details" ("id"),
  "price" REAL,
  "time" TIMESTAMP DEFAULT CURRENT_DATE
);

-- Migration for creating the "User Details" table
CREATE TABLE IF NOT EXISTS "User Details" (
  "id" SERIAL PRIMARY KEY,
  "Email" VARCHAR NOT NULL,
  "Nickname" VARCHAR NOT NULL UNIQUE,
  "avatarBlob" VARCHAR NOT NULL,
  "Name" VARCHAR NOT NULL,
  "Rank Score" INTEGER DEFAULT 0 NOT NULL
);

-- Migration for creating the "Post Details" table
CREATE TABLE IF NOT EXISTS "Post Details" (
  "id" VARCHAR PRIMARY KEY,
  "author" INTEGER NOT NULL REFERENCES "User Details" ("id"),
  "title" VARCHAR NOT NULL,
  "content" TEXT NOT NULL,
  "upvote" INTEGER DEFAULT 0 NOT NULL,
  "published" TIMESTAMP DEFAULT CURRENT_DATE NOT NULL
);

-- Migration for creating the "Post-Stock Relation" table
CREATE TABLE IF NOT EXISTS "Post-Stock Relation" (
  "post" VARCHAR NOT NULL REFERENCES "Post Details" ("id"),
  "stock" INTEGER NOT NULL REFERENCES "Stock Details" ("id"),
  PRIMARY KEY ("post", "stock")
);
