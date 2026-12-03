import { PORTFOLIO_DOCS, KnowledgeDoc } from "./portfolioData";

export interface ScoredDoc extends KnowledgeDoc {
  score: number;
  chunkIndex: number;
}

interface DocumentChunk {
  id: string;
  title: string;
  content: string;
  chunkIndex: number;
  embedding: number[];
}

const OLLAMA_URL =
  process.env.OLLAMA_BASE_URL || "http://localhost:11434";

const EMBED_MODEL =
  process.env.OLLAMA_EMBED_MODEL || "nomic-embed-text";

const CHUNK_SIZE = 120;
const CHUNK_OVERLAP = 20;
const EMBED_BATCH_SIZE = 32;

// Cache the generated document embeddings.
// This avoids embedding the same portfolio data on every request.
let cachedIndex: Promise<DocumentChunk[]> | null = null;

// 1. Split document content into smaller chunks.
function splitIntoChunks(text: string): string[] {
  const words = text.split(/\s+/).filter(Boolean);

  const chunks: string[] = [];

  for (
    let i = 0;
    i < words.length;
    i += CHUNK_SIZE - CHUNK_OVERLAP
  ) {
    const chunk = words.slice(i, i + CHUNK_SIZE).join(" ");

    if (chunk) {
      chunks.push(chunk);
    }
  }

  return chunks;
}

// 2. Generate embeddings using Ollama.
async function generateEmbeddings(
  texts: string[]
): Promise<number[][]> {
  const response = await fetch(`${OLLAMA_URL}/api/embed`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: EMBED_MODEL,
      input: texts,
    }),
    signal: AbortSignal.timeout(6000),
  });

  if (!response.ok) {
    throw new Error("Failed to generate embeddings");
  }

  const data = await response.json();

  if (!Array.isArray(data.embeddings)) {
    throw new Error("Invalid embedding response from Ollama");
  }

  return data.embeddings;
}

// 3. Create the portfolio vector index.
async function createVectorIndex(): Promise<DocumentChunk[]> {
  const chunks: Omit<DocumentChunk, "embedding">[] = [];

  PORTFOLIO_DOCS.forEach((doc) => {
    const documentChunks = splitIntoChunks(doc.content);

    documentChunks.forEach((content, index) => {
      chunks.push({
        id: doc.id,
        title: doc.title,
        content,
        chunkIndex: index,
      });
    });
  });

  const indexedChunks: DocumentChunk[] = [];

  // Generate embeddings in batches.
  for (let i = 0; i < chunks.length; i += EMBED_BATCH_SIZE) {
    const batch = chunks.slice(i, i + EMBED_BATCH_SIZE);

    const embeddings = await generateEmbeddings(
      batch.map(
        (chunk) => `${chunk.title}: ${chunk.content}`
      )
    );

    if (embeddings.length !== batch.length) {
      throw new Error("Embedding count mismatch");
    }

    batch.forEach((chunk, index) => {
      indexedChunks.push({
        ...chunk,
        embedding: embeddings[index],
      });
    });
  }

  return indexedChunks;
}

// 4. Calculate cosine similarity between two vectors.
function cosineSimilarity(
  vectorA: number[],
  vectorB: number[]
): number {
  if (
    vectorA.length !== vectorB.length ||
    vectorA.length === 0
  ) {
    return 0;
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];

    magnitudeA += vectorA[i] ** 2;
    magnitudeB += vectorB[i] ** 2;
  }

  const denominator =
    Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);

  return denominator === 0 ? 0 : dotProduct / denominator;
}

// 5. Basic keyword fallback if Ollama embeddings are unavailable.
function keywordSearch(
  question: string,
  topK: number
): ScoredDoc[] {
  const questionWords = question
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 1);

  return PORTFOLIO_DOCS.map((doc) => {
    const text = `${doc.title} ${doc.content}`.toLowerCase();

    const matches = questionWords.filter(
      (word) => text.includes(word)
    ).length;

    const score =
      questionWords.length > 0
        ? matches / questionWords.length
        : 0;

    return {
      ...doc,
      score,
      chunkIndex: 0,
    };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

// 6. Main semantic retrieval function.
export async function findRelevantDocs(
  question: string,
  topK = 3
): Promise<ScoredDoc[]> {
  try {
    // Create document embeddings only once per server instance.
    if (!cachedIndex) {
      cachedIndex = createVectorIndex().catch((error) => {
        cachedIndex = null;
        throw error;
      });
    }

    const documentIndex = await cachedIndex;

    // Convert the user's question into an embedding.
    const [questionEmbedding] = await generateEmbeddings([
      question,
    ]);

    if (!questionEmbedding) {
      throw new Error("Question embedding not generated");
    }

    // Compare question embedding with document embeddings.
    const results = documentIndex
      .map((doc) => ({
        ...doc,
        score: cosineSimilarity(
          questionEmbedding,
          doc.embedding
        ),
      }))
      .sort((a, b) => b.score - a.score);

    // Return the most relevant chunks.
    return results.slice(0, topK).map((doc) => ({
      id: doc.id,
      title: doc.title,
      content: doc.content,
      score: Number(doc.score.toFixed(4)),
      chunkIndex: doc.chunkIndex,
    }));
  } catch (error) {
    console.error(
      "Semantic retrieval failed. Using keyword fallback:",
      error
    );

    return keywordSearch(question, topK);
  }
}
