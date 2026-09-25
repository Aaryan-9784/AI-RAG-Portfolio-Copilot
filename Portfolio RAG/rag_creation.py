import os
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from llms.model import embeddings

load_dotenv()

def load_and_split_pdfs(pdf_folder_path: str):
    """Loads all PDF files from the given folder and splits them into chunks."""
    documents = []
    if not os.path.exists(pdf_folder_path):
        raise FileNotFoundError(f"Folder not found: {pdf_folder_path}")

    pdf_files = [f for f in os.listdir(pdf_folder_path) if f.lower().endswith(".pdf")]
    print(f"Found {len(pdf_files)} PDF file(s) in {pdf_folder_path}: {pdf_files}")

    for filename in pdf_files:
        filepath = os.path.join(pdf_folder_path, filename)
        print(f"Loading: {filename}...")
        loader = PyPDFLoader(filepath)
        docs = loader.load()
        documents.extend(docs)

    print(f"Loaded {len(documents)} raw document page(s). Splitting into chunks...")
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=100)
    chunks = splitter.split_documents(documents)
    print(f"Created {len(chunks)} text chunks.")
    return chunks

def create_vectorstore_from_pdfs(pdf_folder_path: str, save_path: str = None):
    """Creates a FAISS vector store from PDFs using the Gemini embedding model."""
    chunks = load_and_split_pdfs(pdf_folder_path)
    print("Generating embeddings with Gemini and building FAISS vector store...")
    vectorstore = FAISS.from_documents(chunks, embedding=embeddings)
    if save_path:
        vectorstore.save_local(save_path)
        print(f"Vector store successfully saved to: {save_path}")

    return vectorstore

if __name__ == "__main__":
    pdf_folder = "./Data"
    save_path = "./faiss_index"
    vectorstore = create_vectorstore_from_pdfs(pdf_folder, save_path=save_path)
    total_vectors = vectorstore.index.ntotal
    print(f"SUCCESS: Vector store created with {total_vectors} embeddings.")
