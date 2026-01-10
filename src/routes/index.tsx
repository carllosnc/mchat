import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Send, Trash2, MoreVertical } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const messages = useQuery(api.messages.list)
  const sendMessage = useMutation(api.messages.send)
  const deleteMessage = useMutation(api.messages.remove)
  const [newMessage, setNewMessage] = useState('')
  const [author] = useState('User ' + Math.floor(Math.random() * 1000))
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    await sendMessage({ body: newMessage, author })
    setNewMessage('')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Card className="w-full max-w-2xl gap-0 p-0 flex flex-col shadow-xl border-slate-200">

        <div className='p-[20px] border-b border-slate-200'>
          <span className="font-bold">MChat Room</span>
        </div>

        <CardContent className="p-0">
          <ScrollArea className="h-[500px]">
            <div className="py-[20px] pl-[20px] flex flex-col gap-[10px]">
              {messages === undefined ? (
                <div className="flex justify-center p-4 text-slate-400 italic">
                  Loading messages...
                </div>
              ) : messages.length === 0 ? (
                <div className="flex justify-center p-4 text-slate-400 italic">
                  No messages yet. Be the first to say hi!
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg._id}
                    className={`flex flex-col ${msg.author === author ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm group relative ${
                        msg.author === author
                          ? 'bg-primary text-primary-foreground rounded-tr-none'
                          : 'bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-tl-none'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex-1">
                          <div className="font-bold text-xs mb-1 opacity-70">
                            {msg.author}
                          </div>
                          <div className="wrap-break-word">{msg.body}</div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              className="opacity-0 group-hover:opacity-100 transition-all p-1 -mr-1 -mt-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full outline-none"
                              title="Message options"
                            >
                              <MoreVertical className="w-3.5 h-3.5" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => deleteMessage({ id: msg._id })}
                              className="text-red-600 focus:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete message
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                )).reverse()
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-white dark:bg-slate-900 rounded-b-lg">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
              />
              <Button type="submit" disabled={!newMessage.trim()} className="shrink-0">
                <Send className="w-4 h-4 mr-2" />
                Send
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
      <div className="mt-4 text-xs text-slate-400">
        Logged in as <span className="font-semibold">{author}</span>
      </div>
    </div>
  )
}