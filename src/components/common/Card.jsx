function Card({ children, className = '', as: Component = 'article', ...rest }) {
  return (
    <Component
      className={`rounded-xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  )
}

export default Card
