# LangChain PDF Chatbot (RAG)

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `@langchain/core` | Prompt templates and chains (`.pipe()`). |
| `@langchain/groq` | Connects to Groq LLM models. |
| `@langchain/community` | PDFLoader for reading PDFs. |
| `@langchain/textsplitters` | Splits text into smaller chunks. |
| `@langchain/pinecone` | PineconeStore and embeddings integration. |
| `@pinecone-database/pinecone` | Official Pinecone SDK. |
| `pdf-parse` | Extracts text from PDF files. |
| `dotenv` | Loads API keys from `.env`. |

## ⚙️ Installation

```bash
npm install @langchain/core @langchain/groq @langchain/community @langchain/textsplitters @langchain/pinecone @pinecone-database/pinecone pdf-parse dotenv
 ```

 ## 🔑 Environment Variables 
```bash
GROQ_API_KEY=your_groq_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=your-index
```