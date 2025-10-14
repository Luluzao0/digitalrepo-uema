import { useState } from 'react'
import { Bot, Send } from 'lucide-react'

interface Message {
  id: number
  text: string
  isUser: boolean
  timestamp: Date
}

export function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Olá! Sou o assistente virtual do Repositório Digital UEMA. Como posso ajudá-lo hoje?',
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      isUser: true,
      timestamp: new Date(),
    }

    const aiResponse: Message = {
      id: messages.length + 2,
      text: 'Entendi sua pergunta. Estou processando e buscando as informações relevantes...',
      isUser: false,
      timestamp: new Date(),
    }

    setMessages([...messages, userMessage, aiResponse])
    setInput('')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Bot className="text-primary-500" size={28} />
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Assistente IA</h1>
      </div>
      
      <div className="bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 h-[600px] flex flex-col">
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] p-3 rounded-lg ${
                  message.isUser
                    ? 'bg-primary-500 text-white'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="border-t border-neutral-200 dark:border-neutral-800 p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Digite sua pergunta..."
              className="flex-1 px-4 py-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              className="bg-primary-500 text-white px-5 py-2.5 rounded-lg hover:bg-primary-600 transition-colors flex items-center gap-2"
            >
              <Send size={18} />
              <span>Enviar</span>
            </button>
          </div>
          
          <div className="mt-4 text-sm">
            <p className="font-medium text-neutral-900 dark:text-white mb-2">Sugestões:</p>
            <div className="flex flex-wrap gap-2">
              <button className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
                Como solicitar um documento?
              </button>
              <button className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
                Processos do PROGEP
              </button>
              <button className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors">
                Onde encontro editais?
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
