"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockMessages } from "@/lib/mock-data";
import { Header } from "@/components/layout/header";
import { 
  Send, 
  Paperclip, 
  AlertTriangle, 
  Shield,
  Clock,
  CheckCircle2
} from "lucide-react";

export default function MessagesPage() {
  const params = useParams();
  const conversationId = params.id as string;
  
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() && !selectedFile) return;

    const message = {
      id: messages.length + 1,
      sender: "RM-8421", // Current user
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: "text" as const,
      file: selectedFile ? { name: selectedFile.name, size: selectedFile.size } : undefined
    };

    setMessages([...messages, message]);
    setNewMessage("");
    setSelectedFile(null);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center">
                    <Shield className="mr-2 h-5 w-5 text-green-600" />
                    Secure Conversation
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    Project: AI-Powered Drug Discovery Algorithm
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Active Project</Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Online
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Security Notice */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3" />
              <div>
                <h4 className="font-medium text-yellow-800">Security Guidelines</h4>
                <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                  <li>• Do not share external links or contact information</li>
                  <li>• Keep all communication within the platform</li>
                  <li>• Report any suspicious activity immediately</li>
                  <li>• All messages are encrypted and monitored for safety</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Messages */}
          <Card className="mb-6">
            <CardContent className="p-0">
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "RM-8421" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === "RM-8421"
                          ? "bg-indigo-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium opacity-75">
                          {message.sender}
                        </span>
                        <span className="text-xs opacity-75">
                          {new Date(message.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm">{message.content}</p>
                      {message.file && (
                        <div className="mt-2 p-2 bg-white bg-opacity-20 rounded text-xs">
                          📎 {message.file.name} ({Math.round(message.file.size / 1024)}KB)
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Message Input */}
          <Card>
            <CardContent className="p-4">
              <form onSubmit={handleSendMessage} className="space-y-4">
                {selectedFile && (
                  <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <Paperclip className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-700">
                        {selectedFile.name} ({Math.round(selectedFile.size / 1024)}KB)
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                    >
                      Remove
                    </Button>
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="w-full"
                    />
                  </div>
                  
                  <input
                    type="file"
                    id="file-input"
                    className="hidden"
                    onChange={handleFileSelect}
                    accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                  />
                  
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => document.getElementById('file-input')?.click()}
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  
                  <Button type="submit" disabled={!newMessage.trim() && !selectedFile}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
              
              <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                <span>Press Enter to send</span>
                <div className="flex items-center">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  End-to-end encrypted
                </div>
              </div>
            </CardContent>
          </Card>

          {/* File Sharing Guidelines */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-2">File Sharing Guidelines</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Supported formats: PDF, DOC, DOCX, TXT, PNG, JPG, JPEG</li>
              <li>• Maximum file size: 10MB per file</li>
              <li>• Files are automatically scanned for security</li>
              <li>• Shared files are accessible to both parties only</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}