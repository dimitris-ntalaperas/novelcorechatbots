import Image from "next/image"

interface ChatMessageProps {
  message: string
  isUser: boolean
  personaAvatar?: string
  timestamp?: string
}

export default function ChatMessage({ message, isUser, personaAvatar, timestamp }: ChatMessageProps) {
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div className={`flex max-w-xs lg:max-w-md ${isUser ? "flex-row-reverse" : "flex-row"} items-end space-x-2`}>
        {!isUser && personaAvatar && (
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex-shrink-0 ml-2">
            <Image
              src={personaAvatar || "/placeholder.svg"}
              alt="Persona"
              width={32}
              height={32}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div
          className={`px-4 py-2 rounded-lg ${
            isUser ? "bg-primary-action text-white rounded-br-sm" : "bg-slate-100 text-primary-text rounded-bl-sm"
          }`}
        >
          <p className="text-sm leading-relaxed">{message}</p>
          {timestamp && <p className={`text-xs mt-1 ${isUser ? "text-blue-100" : "text-slate-500"}`}>{timestamp}</p>}
        </div>
      </div>
    </div>
  )
}
