import {z} from "zod"
import {readFileSync} from 'fs'
import path from 'path';
export const Categories = [
	"IndustryNews",
	"GrowthReport",
	"GovernmentPolicies",
	"ScamAndRegionalInstability",
	"GeoPolitical",
	"General",
	"Expansion",
	"MarketShare",
	"ProjectCancellation",
	"ForeignInvestment",
	"Monopoly",
	"Investment",
	"Never",
	"Unknown"
] as const
const categorizedNewsType = z.record(z.enum(Categories),z.array(z.string()))
let datasetJSON = readFileSync(
	path.resolve(
		process.cwd(),
		'./Logic/News/final_stopword.json'
	),'utf-8'
)
export type Category = typeof Categories[number]
export const dataset = categorizedNewsType.parse(JSON.parse(datasetJSON))