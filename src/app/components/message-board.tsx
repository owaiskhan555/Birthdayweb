"use client"

import { useState } from "react"
import { Heart, Send } from "lucide-react"

export default function MessageBoard() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "You are my greatest blessing",
      author: "Me",
    },
    {
      id: 2,
      text: "Forever grateful for you",
      author: "Me",
    },
  ])
  const [newMessage, setNewMessage] = useState("")

  const addMessage = () => {
    if (newMessage.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          text: newMessage,
          author: "Me",
        },
      ])
      setNewMessage("")
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-bold text-rose-900 mb-6 text-center">Love Messages</h2>

      {/* Messages Display */}
      <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-lg p-4 border-l-4 border-rose-500"
          >
            <div className="flex items-start gap-3">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500 flex-shrink-0 mt-1" />
              <div>
                <p className="text-rose-900 font-semibold text-sm">{message.author}</p>
                <p className="text-rose-800">{message.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addMessage()}
          placeholder="Add a love message..."
          className="flex-1 px-4 py-2 border-2 border-rose-200 rounded-lg focus:outline-none focus:border-rose-500 text-rose-900 placeholder-rose-400"
        />
        <button
          onClick={addMessage}
          className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
