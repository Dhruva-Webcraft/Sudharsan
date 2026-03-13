import { useState } from "react"

export default function AIBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi 👋 I am your Lost & Found assistant. Ask me anything!" }
  ])
  const [input, setInput] = useState("")

  const getBotReply = (msg) => {
    const text = msg.toLowerCase()

    if (text.includes("report")) {
      return "To report a lost or found item, scroll to the 'Report Item' section and submit the form."
    }

    if (text.includes("contact")) {
      return "You can contact the person who reported the item through the information provided in the listing."
    }

    if (text.includes("lost")) {
      return "Check the Lost category in Browse Items. You might find your item there."
    }

    if (text.includes("found")) {
      return "Items marked as FOUND are items someone has already located."
    }

    return "I'm here to help! Try asking about reporting items or browsing listings."
  }

  const sendMessage = () => {
    if (!input.trim()) return

    const userMsg = { from: "user", text: input }
    const botMsg = { from: "bot", text: getBotReply(input) }

    setMessages(prev => [...prev, userMsg, botMsg])
    setInput("")
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-orange-500 hover:bg-orange-600 
        text-white w-14 h-14 rounded-full shadow-lg flex items-center 
        justify-center text-2xl z-50"
      >
        🤖
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 bg-white dark:bg-slate-900
        border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50">

          <div className="p-3 border-b font-semibold text-sm">
            Lost & Found Assistant
          </div>

          <div className="h-64 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg max-w-[80%] ${
                  m.from === "bot"
                    ? "bg-gray-100 dark:bg-slate-700"
                    : "bg-orange-500 text-white ml-auto"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              className="flex-1 p-2 text-sm bg-transparent outline-none"
            />
            <button
              onClick={sendMessage}
              className="px-3 text-orange-500 font-semibold"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  )
}