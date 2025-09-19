class TrieNode {
    children: Map<string, TrieNode>;
    isEndOfWord: boolean;

    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
    }
}

class Trie {
    root: TrieNode;

    constructor() {
        this.root = new TrieNode();
    }

    insert(word: string) {
        let node = this.root;
        for (const char of word) {
            if (!node.children.has(char)) {
                node.children.set(char, new TrieNode());
            }
            node = node.children.get(char)!;
        }
        node.isEndOfWord = true;
    }

    search(prefix: string): string[] {
        let node = this.root;
        for (const char of prefix) {
            if (!node.children.has(char)) {
                return [];
            }
            node = node.children.get(char)!;
        }
        return this.findAllWords(node, prefix);
    }

    findAllWords(node: TrieNode, prefix: string): string[] {
        const result: string[] = [];
        if (node.isEndOfWord) {
            result.push(prefix);
        }
        for (const [char, child] of node.children) {
            result.push(...this.findAllWords(child, prefix + char));
        }
        return result;
    }
}
export class SymbolComplete {
    trie: Trie;
    dictionary:string[]
    constructor(dictionary: string[]) {
        this.trie = new Trie();
        
        // Build trie and n-gram model
        for (const word of dictionary) {
            this.trie.insert(word.toLowerCase());
        }
        this.dictionary=dictionary
    }

    suggest(prefix: string, maxSuggestions: number): string[] {
        prefix = prefix.toLowerCase()
        let candidateWords = this.trie.search(prefix);
        if(candidateWords.length<maxSuggestions){
        	let corrected_words:[string,number][] = []
	        this.dictionary.forEach(word=>{
	        	let distance:number
	        	if((distance=this.levenshteinDistance(prefix,word))<3){
                // const distance=this.levenshteinDistance(prefix,word)	
                corrected_words.push([word,distance])
	        	}
	        })
	        candidateWords=candidateWords.concat(
	        	corrected_words
	        		.sort((a,b)=>b[1]-a[1])
	        		.map(a=>a[0])
	        )
        }
        return candidateWords.slice(0, maxSuggestions);
    }

    levenshteinDistance(word1: string, word2: string): number {
        const dp: number[][] = Array.from({ length: word1.length + 1 }, () => Array.from({ length: word2.length + 1 }, () => 0));
        for (let i = 0; i <= word1.length; i++) {
            for (let j = 0; j <= word2.length; j++) {
                if (i === 0) {
                    dp[i][j] = j;
                } else if (j === 0) {
                    dp[i][j] = i;
                } else if (word1[i - 1] === word2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
                }
            }
        }
        return dp[word1.length][word2.length];
    }

}

interface Index {
    [ngram: string]: Set<string>;
}
export class CompanySearch {
    private companyNames: string[];

    constructor() {
        this.companyNames = [];
    }

    // Method to train the model with a list of company names
    public train(listOfCompanyNames: string[]): void {
        this.companyNames = listOfCompanyNames;
    }

    // Method to search for relevant company names based on a query
    public search(query: string): string[] {
        const relevanceMap: Map<string, number> = new Map();

        // Calculate relevance scores for each company name
        for (const companyName of this.companyNames) {
            const score = this.calculateRelevance(query, companyName);
            if (score > 0) {
                relevanceMap.set(companyName, score);
            }
        }

        // Sort relevanceMap by relevance scores in descending order
        const sortedCompanies = Array.from(relevanceMap.entries())
                                  .sort((a, b) => b[1] - a[1])
                                  .map(entry => entry[0]);

        return sortedCompanies;
    }

    // Function to calculate relevance score based on n-grams
    private calculateRelevance(query: string, companyName: string): number {
        // Normalize query and company name (convert to lowercase and remove spaces)
        const normalizedQuery = query.toLowerCase().replace(/\s/g, '');
        const normalizedCompanyName = companyName.toLowerCase().replace(/\s/g, '');

        let relevanceScore = 0;

        // Iterate over each possible n-gram (bi-grams and tri-grams in this case)
        for (let n = 2; n <= 3; n++) {
            for (let i = 0; i <= normalizedQuery.length - n; i++) {
                const ngram = normalizedQuery.substring(i, i + n);
                if (normalizedCompanyName.includes(ngram)) {
                    relevanceScore++;
                }
            }
        }

        return relevanceScore;
    }
}
