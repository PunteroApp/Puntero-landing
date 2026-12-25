export default function Telefono ({ src, alt, className = "", lazy = true }) {
    return (
        <div className={`rounded-[2rem] border border-line bg-surface-2 p-1.5 md:p-2 shadow-2xl shadow-black/40 ${className}`}>
            <img src={src} alt={alt} width="780" height="1688" loading={lazy ? "lazy" : "eager"} className="block h-auto w-full rounded-[1.6rem] max-sm:aspect-[390/620] max-sm:object-cover max-sm:object-top" />
        </div>
    )
}
