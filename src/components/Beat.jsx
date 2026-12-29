// A numbered block in a case study's story, like "01 · The problem".
export default function Beat({number, label, title, children}){
    return(
        <div className='border-b border-line py-10'>
            <p className='m-0 text-xs font-bold uppercase tracking-widest text-brand md:text-xs'>{number} · {label}</p>
            <h2 className='mt-2 mb-4'>{title}</h2>
            {children}
        </div>
    )
}
