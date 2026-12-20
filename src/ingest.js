// 1. load pdf

import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { PineconeStore } from "@langchain/pinecone";
import { embeding, pineconeIndex, namespace } from "./pinecone.js";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const loader = new PDFLoader("data/dtech10-policy.pdf");
const docs = await loader.load();
console.log(docs, "docs...");

// 2. Chunks them

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
});

const chunks = await splitter.splitDocuments(docs);
console.log("chunks created", chunks);

// 3. create embeddings
// 4. store in vector db 

await PineconeStore.fromDocuments(chunks, embeding, {
    pineconeIndex, namespace
})

console.log("All data stored in vectore db");
