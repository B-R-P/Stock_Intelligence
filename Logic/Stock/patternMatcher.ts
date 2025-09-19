
class TrieNode {
    children: { [key: string]: TrieNode };
    isEndOfWord: boolean;

    constructor() {
        this.children = {};
        this.isEndOfWord = false;
    }
}

class Trie {
    root: TrieNode;

    constructor() {
        this.root = new TrieNode();
    }

    public insert(word: string): void {
        if (!word) {
            throw new Error("Invalid input: word cannot be null or empty");
        }
        let node = this.root;
        for (const char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        node.isEndOfWord = true;
    }

    public search(word: string): boolean {
        if (!word) {
            throw new Error("Invalid input: word cannot be null or empty");
        }
        let node = this.root;
        for (const char of word) {
            if (!node.children[char]) {
                return false;
            }
            node = node.children[char];
        }
        return node.isEndOfWord;
    }

    public startsWith(prefix: string): boolean {
        if (!prefix) {
            throw new Error("Invalid input: prefix cannot be null or empty");
        }
        let node = this.root;
        for (const char of prefix) {
            if (!node.children[char]) {
                return false;
            }
            node = node.children[char];
        }
        return true;
    }
}

export function getPatterns(searchString: string, pattern: Trie): string[] {
    // Tokenize search string
    const tokens = tokenize(searchString);

    const matches: string[] = [];
    // Search for stock symbols in the tokenized search string
    for (let token of tokens) {
        let t = getWordFromToken(token)
        if (pattern.search(t)) {
            matches.push(t);
        }
    }

    return matches;
}
export function getPatternIndices(searchString: string, pattern: Trie): [number,number][] {
    // Tokenize search string
    const tokens = tokenize(searchString);

    const matches: [number,number][] = [];
    let p =0
    // Search for stock symbols in the tokenized search string
    for (let token of tokens) {
        let t = getWordFromToken(token)
        if (t!== '' && pattern.search(t)) {
            matches.push([p+token.indexOf(t),p+t.length]);
        }
        p+=token.length+1
    }

    return matches;
}


// Tokenize function to handle whitespace, punctuation, and special characters
function tokenize(text: string): string[] {
    // Split text by whitespace and punctuation
    return text.split(/[\s,.!?]+/).filter(token => token !== '');
}

// Helper function to extract word from token
function getWordFromToken(token: string): string {
    return token.replace(/[^A-Za-z0-9&]/g, '').trim(); // Remove non-alphanumeric characters
}
export function generatePattern(tokens:string[]){
    const trie = new Trie();
    tokens.forEach(token=>trie.insert(token));    
    return trie
}
