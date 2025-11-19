interface CaseStudyCardProps {
  title: string
  summary: string
  tags?: string[]
  color?: string
}

export default function CaseStudyCard({ title, summary, tags = [], color = 'from-primary to-accent' }: CaseStudyCardProps){
  return (
    <article className="group relative overflow-hidden bg-white/5 p-6 md:p-8 rounded-xl border border-white/10 hover:bg-white/10 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
      <div className={`absolute top-0 left-0 w-2 h-full bg-linear-to-b ${color}`} />
      
      <h3 className="font-semibold text-xl mb-3 group-hover:text-accent transition-colors">{title}</h3>
      <p className="text-light mb-4 leading-relaxed">{summary}</p>
      
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
      )}
      
      <div className="flex items-center text-accent text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
        View Details <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </article>
  )
}
