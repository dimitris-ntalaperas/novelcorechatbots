import Image from "next/image"
import Link from "next/link"

interface PersonaCardProps {
  id: string
  name: string
  tagline: string
  avatar: string
}

export default function PersonaCard({ id, name, tagline, avatar }: PersonaCardProps) {
  return (
    <Link href={`/chat/${id}`}>
      <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-primary-secondary transition-all duration-200 cursor-pointer">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden mb-4">
            <Image
              src={avatar || "/placeholder.svg"}
              alt={name}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-lg font-bold text-primary-text mb-2">{name}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{tagline}</p>
        </div>
      </div>
    </Link>
  )
}
