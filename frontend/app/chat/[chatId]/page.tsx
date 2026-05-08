'use client'

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { client } from "@/lib/apolloClient";
import { jwtDecode } from "jwt-decode";
import { GET_USER_DOCUMENTS } from "@/lib/graphql/mutations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface JwtPayload {
  sub: number;
  email: string;
}

interface Document {
  id: number;
  content: string;
  userId: number;
}

const page = () => {
  const params = useParams();
  const chatId = params.chatId as string;

  const [isModalOpen, setIsModalOpen] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  // Get userId from token
  const getUserId = () => {
    const authDataRaw = localStorage.getItem('username');
    if (!authDataRaw) return null;
    const authData = JSON.parse(authDataRaw);
    const token = authData?.token;
    if (!token) return null;
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.sub;
    } catch {
      return null;
    }
  };

  const userId = getUserId();

  // Fetch user documents
  useEffect(() => {
    if (!userId) return;
    const fetchDocuments = async () => {
      try {
        const { data } = await client.query<{ userDocuments: Document[] }>({
          query: GET_USER_DOCUMENTS,
          variables: { userId },
        });
        setDocuments(data?.userDocuments ?? []);
      } catch (error) {
        console.error('Error fetching documents:', error);
      }
    };
    fetchDocuments();
  }, []);

  const handleSave = () => {
    // Handle save logic, e.g., send first message or set title
    console.log("Saved:", inputValue);
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleDocumentSelect = (doc: Document) => {
    setSelectedDocument(doc);
  };

  return (
    <>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h2 className="text-lg font-bold mb-4">Welcome to Chat {chatId}</h2>
            <Input
              placeholder="Enter your first message or title..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="mb-4"
            />
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                Save
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Chat Page */}
      {!isModalOpen && (
        <div className="min-h-[calc(100dvh-68px)] mx-auto container text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            {/* Left Side: Documents List */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Your Documents</h2>
              {documents.length > 0 ? (
                documents.map((doc) => (
                  <div key={doc.content} onClick={() => handleDocumentSelect(doc)}>{doc.content.substring(0, 100) + '...'}</div>
                ))
              ) : (
                <p>No documents found.</p>
              )}
            </div>

            {/* Right Side: Selected Document and Input */}
            <div className="space-y-4">
              {selectedDocument ? (
                <div>
                  <h2 className="text-xl font-bold">Selected Document</h2>
                  <div className="bg-gray-800 p-4 rounded">
                    <p>{selectedDocument.content}</p>
                  </div>
                </div>
              ) : (
                <p>Select a document to view.</p>
              )}
              <div>
                <Input placeholder="Type your message..." />
                <Button className="mt-2">Send</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default page;