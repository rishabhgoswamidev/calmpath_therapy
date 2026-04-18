import { LucideIcon } from "lucide-react"

type CardProps = {
  icon: LucideIcon
  title: string
  desc: string
  className?: string
}

const Card = ({ icon: Icon, title, desc, className }: CardProps) => {
  return (
    <div
      className={`bg-card w-full max-w-[330px] min-h-[220px] rounded-2xl p-6 flex flex-col justify-between ${className || ""}`}
    >
      <div className="size-10 bg-background rounded-full flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg sm:text-xl font-semibold">{title}</h3>
        <p className="text-sm text-muted">{desc}</p>
      </div>
    </div>
  )
}

export default Card