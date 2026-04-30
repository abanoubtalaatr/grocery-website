type Props = {
  title: string
  description: string
}

export function ProfilePlaceholder({ title, description }: Props) {
  return (
    <div>
      <h1 className="text-grocery-900 text-2xl font-bold tracking-tight">{title}</h1>
      <p className="text-grocery-600 mt-2 max-w-lg text-sm leading-relaxed">{description}</p>
      <p className="text-grocery-500 mt-6 rounded-xl border border-dashed border-grocery-200 bg-grocery-50/50 px-4 py-8 text-center text-sm">
        This section will connect to your account API when it&apos;s ready.
      </p>
    </div>
  )
}
