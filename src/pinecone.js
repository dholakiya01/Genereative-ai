import { PineconeEmbeddings, PineconeStore } from '@langchain/pinecone';
import { Pinecone } from '@pinecone-database/pinecone';
import { configDotenv } from "dotenv";
configDotenv();


// 1024 dimensions
export const embeding = new PineconeEmbeddings({
    model: "multilingual-e5-large",
});

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

export const pineconeIndex = pc.Index("company-policy");
export const namespace = 'dtech10-policy';

export const getvectorStore = () => {
    return PineconeStore.fromExistingIndex(embeding, { pineconeIndex, namespace });
}

// await pc.indexes.create({
//     name: 'company-policy',
//     schema: {
//         fields: {
//             chunk_text: { type: 'string', fullTextSearch: { language: 'en' }, embed: {} },
//         },
//     },
//     waitUntilReady: true,
//     suppressConflicts: true,
// });

// const index = pc.index({ name: 'company-policy', namespace: '__default__' });