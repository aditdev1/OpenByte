import { prompt } from './prompts.ts';

export const methods = [
  prompt('sorting', 'methods', 'Name a way to put a list in order.', 'Think of how you would organize names, numbers, or dates.', 'https://xlinux.nist.gov/dads/', `
0|Alphabetical order|alphabetically;alphabetical sorting;A to Z;A-Z;abc order|Alphabetical order sorts text the way words are arranged in a dictionary.
0|Numerical order|numeric order;by number;by value|Numerical order compares the values of numbers instead of treating them as text.
0|Chronological order|chronologically;by date;date order|Chronological order sorts events or items by when they happened.
0|Ascending order|ascending;smallest to largest;least to greatest;low to high|Ascending order puts smaller values before larger ones.
0|Descending order|descending;largest to smallest;greatest to least;high to low|Descending order puts larger values before smaller ones.
0|Bubble sort|bubblesort|Bubble sort repeatedly swaps neighboring values that are out of order.
1|Selection sort|selectionsort|Selection sort repeatedly selects the smallest remaining element for the next position.
1|Insertion sort|insertionsort|Insertion sort grows a sorted prefix by inserting each new value where it belongs.
1|Quicksort|quick sort|Quicksort partitions elements relative to a pivot before sorting the partitions.
2|Merge sort|mergesort|Merge sort divides data into halves and combines the sorted halves in order.
2|Heapsort|heap sort|Heapsort builds a heap and places its extreme element into its final position repeatedly.
2|Counting sort|countingsort|Counting sort counts occurrences and works best when keys span a modest integer range.
2|Bucket sort|bucketsort|Bucket sort separates values into buckets and sorts each bucket separately.
2|Radix sort|radixsort|Radix sort processes digits or groups of bits to sort keys without direct comparison.
3|Shellsort|Shell sort|Shellsort moves values across progressively smaller gaps before a final insertion-style pass.
3|Timsort|Tim sort|Timsort identifies already ordered runs and merges them efficiently.
3|Cocktail shaker sort|cocktail sort;bidirectional bubble sort|Cocktail shaker sort alternates the direction of bubble-sort passes.
3|Comb sort|combsort|Comb sort compares elements at a shrinking gap to move distant out-of-order items early.
3|Gnome sort|gnomesort|Gnome sort walks forward when items are in order and swaps backward otherwise.
3|Introsort|intro sort;introspective sort|Introsort switches away from quicksort when recursion becomes too deep.
4|Cycle sort|cyclesort|Cycle sort rearranges values by permutation cycles to minimize writes.
4|Pancake sort|pancake sorting|Pancake sort orders values through reversals of prefixes.
4|Bitonic sort|bitonic mergesort;bitonic sorter|A bitonic sorting network uses a fixed comparison pattern built around bitonic sequences.
4|Pigeonhole sort|pigeonhole sorting|Pigeonhole sort sorts keys by placing them into slots representing their values.
4|Odd-even transposition sort|odd even sort;brick sort|Odd-even transposition sort alternates comparisons of odd and even pairs of neighbors.
4|Patience sorting|patience sort|Patience sorting forms piles and relates to finding a longest increasing subsequence.
4|Tournament sort|tournament sorting|Tournament sort uses a tree of comparisons so the next winner can be found with a short update path.
5|Smoothsort|smooth sort|Smoothsort adapts heapsort using Leonardo heaps to take advantage of data already in order.|https://www.cs.utexas.edu/~EWD/ewd07xx/EWD796a.PDF
5|Ford–Johnson algorithm|Ford Johnson;merge insertion sort|Merge insertion sort uses pairwise comparisons and a special insertion order to limit comparisons.
5|Powersort|power sort|Powersort chooses how to merge pre-existing runs based on their positions and lengths.|https://arxiv.org/abs/1805.04154
5|Strand sort|strandsort|Strand sort repeatedly extracts ascending subsequences and merges them into the result.
5|American flag sort|American flag sorting|American flag sort is an in-place variant of most-significant-digit radix sort.
5|Batcher odd–even mergesort|Batcher odd even merge sort;odd even mergesort|Batcher’s network merges sorted sequences with a fixed pattern of compare-exchange steps.
5|Spreadsort|spread sort|Spreadsort combines radix-style partitioning with comparison sorts for smaller ranges.
`),
  prompt('ml', 'methods', 'Name an AI tool or a way computers learn from examples.', 'Think of a chatbot you know, or how a program might learn to make predictions.', 'https://scikit-learn.org/stable/user_guide.html', `
0|ChatGPT|Chat GPT|ChatGPT is a conversational tool that generates responses with language models.|https://openai.com/chatgpt/overview/
0|Google Gemini|Gemini|Gemini is a Google AI assistant that can respond to questions and work with images and text.|https://gemini.google.com/
0|Microsoft Copilot|Copilot|Microsoft Copilot is an AI assistant that can respond to prompts and help with tasks.|https://www.microsoft.com/en-us/microsoft-copilot
0|Claude|Anthropic Claude|Claude is an AI assistant that can answer questions and work with text or images.|https://www.anthropic.com/claude
1|Supervised learning||Supervised learning uses examples with known answers to train a model.
1|Learning from feedback|reinforcement learning|Reinforcement learning uses rewards from actions to help a system learn what to do.
0|Linear regression||Linear regression fits a weighted sum of features to predict a numeric value.
0|Decision tree|decision tree learning|A decision tree learns a sequence of splits that route an example to a prediction.
1|Logistic regression||Logistic regression models class probabilities using a linear combination passed through a logistic function in the binary case.
1|K-means|k means;kmeans|K-means alternates assigning examples to centroids and recomputing the centroids.
1|K-nearest neighbors|k nearest neighbours;KNN|KNN predicts from the labels or values of training examples nearest to a new example.
1|Random forest||A random forest aggregates predictions from trees fitted with randomized training choices.
2|Support vector machine|SVM;support vector classification|An SVM finds a separating boundary using a margin between classes.
2|Naive Bayes|naïve Bayes|Naive Bayes applies Bayes’ rule with a conditional independence assumption about features.
2|Ridge regression||Ridge adds a squared coefficient penalty to limit the magnitude of fitted weights.
2|Lasso regression|LASSO|Lasso penalizes absolute coefficient sizes and can set some coefficients to zero.
2|Gradient boosting||Gradient boosting adds models in stages to improve predictions under a chosen loss.
2|Q-learning|Q learning|Q-learning estimates action values using rewards and the value of a best future action.
3|AdaBoost|adaptive boosting|AdaBoost combines weak learners while increasing the influence of misclassified examples.
3|DBSCAN|density based spatial clustering of applications with noise|DBSCAN groups points with dense neighborhoods and can mark isolated points as noise.
3|Principal component analysis|PCA|PCA finds orthogonal directions that capture the most variance in data.
3|Isolation forest||Isolation forests find unusual points by how quickly random splits isolate them.
3|Expectation maximization|EM algorithm|EM alternates estimating hidden-variable expectations and optimizing model parameters.
3|Agglomerative clustering|agglomerative hierarchical clustering|Agglomerative clustering starts with separate points or groups and repeatedly merges groups.
4|Spectral clustering||Spectral clustering uses eigenvectors of a similarity graph operator to expose group structure.
4|OPTICS|ordering points to identify the clustering structure|OPTICS orders points to preserve density relationships across several distance scales.
4|Elastic net|elastic net regression|Elastic net combines absolute-value and squared penalties on regression coefficients.
4|Perceptron learning algorithm|perceptron|The perceptron updates weights in response to classification mistakes.
4|SARSA||SARSA updates action values using the next action actually chosen by the current policy.
4|Gaussian process regression|GPR|Gaussian process regression defines a distribution over functions using a covariance kernel.
5|BIRCH|balanced iterative reducing and clustering using hierarchies|BIRCH stores compact statistics in a clustering feature tree for efficient clustering of large datasets.
5|Affinity propagation||Affinity propagation passes messages between points to identify representative exemplars.
5|RANSAC|random sample consensus|RANSAC repeatedly fits models from small randomly sampled subsets to find one supported by many observations.
5|Passive-aggressive learning|passive aggressive algorithm|Passive-aggressive learning updates a predictor only when its margin loss calls for a correction.
5|HDBSCAN|hierarchical DBSCAN|HDBSCAN builds a density-based clustering hierarchy and selects stable clusters from it.|https://scikit-learn.org/stable/modules/generated/sklearn.cluster.HDBSCAN.html
5|Locally linear embedding|LLE|LLE learns low-dimensional coordinates that preserve how each point is reconstructed from its neighbors.
`),
  prompt('data-structure', 'methods', 'Name a way to organize information in a program.', 'Think of ways to keep track of a bunch of items or arrange information in rows and columns.', 'https://xlinux.nist.gov/dads/', `
0|Table|data table|A table arranges data into rows and columns so related information is easy to find.
0|Dictionary|key-value pairs|A dictionary stores values under keys, so you can look up a value by its label.
0|Array||An array stores elements in positions that can be accessed using an index.
0|List||A list maintains a sequence of values in order.
0|Stack|LIFO stack|A stack removes the most recently added item first.
0|Queue|FIFO queue|A regular queue removes the least recently added item first.
1|Linked list||A linked list represents a sequence with nodes that point to neighboring nodes.
1|Hash table|hash map;hashmap|A hash table chooses where to store a key by evaluating a hash function.
1|Binary tree||A binary tree allows each node to have at most two children.
1|Set||A set represents distinct items and supports membership checks.
2|Binary search tree|BST|A binary search tree orders its keys so that comparisons identify the next branch to search.
2|Priority queue||A priority queue chooses which item to remove using a priority value.
2|Binary heap|heap|A binary heap arranges values in a complete tree with a priority condition between parents and children.
2|Graph||A graph uses vertices and edges to represent connections.
2|Trie|prefix tree|A trie shares a path between strings that have a common prefix.
2|Deque|double-ended queue|A deque allows insertion and removal at both ends.
3|Disjoint-set union|DSU;union find|A disjoint-set structure keeps track of separate groups and supports merging them.
3|Red–black tree|red black tree|A red–black tree uses color rules and rotations to keep search paths short.
3|AVL tree|Adelson-Velsky and Landis tree|An AVL tree requires the heights of adjacent subtrees at a node to differ by at most one.
3|B-tree|B tree|A B-tree stores multiple ordered keys in each node to reduce the number of nodes visited.
3|Bloom filter||A Bloom filter can rule out set membership but may return false positives.
4|Skip list|skiplist|A skip list adds sparse layers that jump over portions of a sorted sequence.
4|Splay tree||A splay tree rotates an item toward the root after access.
4|Segment tree||A segment tree breaks ranges into smaller regions and can store aggregates for queries.
4|Fenwick tree|binary indexed tree;BIT|A Fenwick tree maintains prefix sums with indexed updates and queries.
4|Treap||A treap combines binary-search ordering of keys with heap ordering of priorities.
4|R-tree|R tree|An R-tree groups bounding rectangles for spatial searching.
5|van Emde Boas tree|vEB tree|A van Emde Boas tree recursively divides an integer universe into smaller clusters.
5|Y-fast trie|y fast trie|A y-fast trie combines a sampled index with ordered groups to support fast integer predecessor queries.
5|Wavelet tree||A wavelet tree partitions a sequence by symbol range to answer rank and selection queries.
5|Finger tree||A finger tree provides efficient access at either end and uses measurements to find split points.
5|Pairing heap||A pairing heap links heap-ordered trees and pairs children when removing the root.
5|Count–min sketch|count min sketch|A count–min sketch estimates item frequencies using several hashed arrays of counters.
`),
  prompt('graph-algorithm', 'methods', 'Name a map app or an algorithm that works with connections.', 'Think of what gives you directions to a friend’s house, or how a program works with a network of roads.', 'https://xlinux.nist.gov/dads/', `
0|Google Maps||Google Maps can give directions for walking, driving, cycling, or public transit.|https://www.google.com/maps
0|Apple Maps|Apple map|Apple Maps can show routes and give turn-by-turn directions.|https://www.apple.com/maps/
0|Waze||Waze uses traffic information to provide driving directions.|https://www.waze.com/
0|GPS|satellite navigation;GPS navigation|GPS helps a navigation device work out where it is, so the device can guide you along a route.
0|Breadth-first search|BFS|BFS explores a graph in layers from a starting vertex.
0|Depth-first search|DFS|DFS follows a branch until it has no unvisited continuation, then backtracks.
1|Dijkstra’s algorithm|Dijkstra;Dijkstra algorithm|Dijkstra finds shortest paths from a start vertex when edge weights are nonnegative.
1|A* search|A*;A star;A-star search|A* ranks paths using their cost so far plus a heuristic for the remaining cost.
1|Flood fill||Flood fill identifies a connected region that satisfies a condition, such as pixels of one color.
2|Kruskal’s algorithm|Kruskal;Kruskal algorithm|Kruskal grows a minimum spanning forest by choosing inexpensive edges that avoid cycles.
2|Prim’s algorithm|Prim;Prim algorithm|Prim grows a minimum spanning tree by repeatedly attaching a cheapest eligible edge.
2|Bellman–Ford algorithm|Bellman Ford|Bellman–Ford can find shortest paths with negative edges and detect reachable negative cycles.
2|Floyd–Warshall algorithm|Floyd Warshall|Floyd–Warshall computes all-pairs shortest paths by considering intermediate vertices.
2|Kahn’s algorithm|Kahn algorithm;Kahn topological sort|Kahn’s algorithm builds a topological ordering by repeatedly removing vertices with no incoming edges.
3|PageRank||PageRank calculates a ranking using the long-run behavior of a modeled random walk.
3|Ford–Fulkerson method|Ford Fulkerson;Ford Fulkerson algorithm|Ford–Fulkerson increases flow by repeatedly finding a path in the residual network.
3|Edmonds–Karp algorithm|Edmonds Karp|Edmonds–Karp implements maximum-flow augmentation using shortest residual paths by edge count.
3|Kosaraju’s algorithm|Kosaraju;Kosaraju algorithm|Kosaraju uses depth-first passes on a directed graph and its transpose to identify strongly connected components.
3|Tarjan’s strongly connected components algorithm|Tarjan SCC|Tarjan finds strongly connected components in one depth-first traversal using low-link information and a stack.
3|Hierholzer’s algorithm|Hierholzer;Hierholzer algorithm|Hierholzer constructs an Eulerian tour by splicing closed walks together.
4|Borůvka’s algorithm|Boruvka;Boruvka algorithm|Borůvka repeatedly connects each component through a cheapest outgoing edge.
4|Dinic’s algorithm|Dinic;Dinitz algorithm;Dinic algorithm|Dinic organizes augmenting paths into levels and sends blocking flows.
4|Johnson’s algorithm|Johnson APSP|Johnson reweights edges so repeated Dijkstra searches can handle original negative weights without negative cycles.
4|Hopcroft–Karp algorithm|Hopcroft Karp|Hopcroft–Karp finds a maximum bipartite matching by augmenting along several short paths per phase.
4|Gabow’s SCC algorithm|Gabow SCC|Gabow’s path-based algorithm uses two stacks to find strongly connected components.
4|Push–relabel algorithm|push relabel;preflow push|Push–relabel moves excess flow between vertices and updates height labels to make progress.
5|Stoer–Wagner algorithm|Stoer Wagner|Stoer–Wagner finds a global minimum cut in an undirected weighted graph through repeated contraction phases.
5|Karger’s algorithm|Karger;Karger contraction algorithm|Karger’s randomized algorithm contracts edges to sample a global minimum cut.
5|Suurballe’s algorithm|Suurballe;Suurballe algorithm|Suurballe’s algorithm finds a minimum-total-cost pair of edge-disjoint paths under nonnegative weights.
5|Edmonds’ blossom algorithm|blossom algorithm;Edmonds blossom|The blossom algorithm contracts odd cycles while searching for augmenting paths in general matchings.
5|Gomory–Hu tree algorithm|Gomory Hu algorithm;Gomory Hu|A Gomory–Hu tree represents all pairwise minimum cut values of an undirected graph with a weighted tree.
5|Lengauer–Tarjan algorithm|Lengauer Tarjan|Lengauer–Tarjan computes dominators in a directed graph, as used by compilers to analyze control flow.
`),
  prompt('compression', 'methods', 'Name a way to make files smaller without losing information.', 'Think of what you would do if an email attachment was too big to send.', 'https://xlinux.nist.gov/dads/', `
0|ZIP|zip file;zipping;zip compression|A ZIP archive packs files together and can shrink them without changing what you get back.
0|7-Zip|7zip;7 zip|7-Zip is a program for making and opening compressed archives.|https://www.7-zip.org/
0|WinZip|Win Zip|WinZip is a program for creating and opening compressed ZIP archives.|https://www.winzip.com/
1|gzip|GNU zip|gzip compresses files using the DEFLATE method and can restore the same data.|https://www.gnu.org/software/gzip/
0|Run-length encoding|RLE;run length coding|Run-length encoding replaces a sequence of repeated symbols with a symbol and a count.
1|Huffman coding|Huffman encoding;Huffman compression|Huffman coding builds a prefix code that gives frequent symbols shorter representations.
1|DEFLATE||DEFLATE combines length-distance references with Huffman coding and is used by gzip and PNG.|https://www.rfc-editor.org/rfc/rfc1951
2|Lempel–Ziv–Welch|LZW;Lempel Ziv Welch compression|LZW builds a dictionary of strings from earlier input as it processes the stream.
2|LZ77|Lempel Ziv 77|LZ77 replaces repeated substrings with references into a sliding window of earlier data.
2|LZ78|Lempel Ziv 78|LZ78 creates a dictionary of phrases as it parses its input.
2|LZ4||LZ4 prioritizes fast compression and decompression with a simple byte-oriented representation.
2|Zstandard|zstd|Zstandard combines match finding and entropy coding and supports trained dictionaries.|https://www.rfc-editor.org/rfc/rfc8878
3|Arithmetic coding|arithmetic encoding|Arithmetic coding represents a sequence by narrowing a numeric interval based on probabilities.
3|LZMA|Lempel Ziv Markov chain algorithm|LZMA uses dictionary matching and range coding and is used in formats such as 7z.
3|Brotli||Brotli combines dictionary references, context modeling, and entropy coding and is used for web compression.|https://www.rfc-editor.org/rfc/rfc7932
3|Snappy||Snappy emphasizes high throughput over maximum compression ratio.
3|LZO|Lempel Ziv Oberhumer|LZO is a family of fast compression algorithms designed for rapid decompression.
4|Range coding|range encoding|Range coding represents a sequence by refining an interval, commonly with integer arithmetic.
4|Golomb coding|Golomb code|Golomb coding efficiently represents integers with some geometric-like probability distributions.
4|Rice coding|Golomb Rice coding;Rice code|Rice coding is a Golomb code with a power-of-two parameter, which simplifies implementation.
4|LZF||LZF is a lightweight sliding-window compression algorithm optimized for speed.
4|LZSS|Lempel Ziv Storer Szymanski|LZSS distinguishes literal symbols from match references so short matches need not waste space.
4|QOI|Quite OK Image Format|QOI encodes pixels losslessly using color differences, repeated pixels, and an index of recent values.|https://qoiformat.org/
5|Prediction by partial matching|PPM;PPM compression|PPM estimates symbol probabilities using preceding symbols as contexts.
5|Context tree weighting|CTW|CTW efficiently mixes predictions from context models of different depths.
5|Asymmetric numeral systems|ANS|ANS entropy coding encodes symbol probabilities through updates to an integer state.|https://arxiv.org/abs/1311.2540
5|LZP|Lempel Ziv prediction|LZP uses previously seen contexts to predict where a useful string match may begin.
5|Re-Pair|RePair compression|Re-Pair builds a grammar by replacing frequent pairs of adjacent symbols with new symbols.|https://doi.org/10.1109/5.892708
5|Sequitur|Sequitur algorithm|Sequitur builds a hierarchical grammar by replacing repeated pairs and eliminating single-use rules.
`),
];
