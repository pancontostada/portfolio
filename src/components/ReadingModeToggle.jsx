// Switches a case study between its two-minute skim version and the full story.
export default function ReadingModeToggle({isSkim, onChange}){

    const modeButton = isActive => `rounded-full px-4 py-1.5 text-sm font-semibold cursor-pointer ${isActive ? 'bg-white text-ink shadow-sm' : 'text-body hover:text-ink'}`

    return(
        <div className='flex flex-wrap items-center gap-3'>
            <p className='m-0 text-sm md:text-sm'>Reading mode</p>
            <div role='group' aria-label='Reading mode' className='inline-flex rounded-full bg-tint p-1'>
                <button type='button' aria-pressed={isSkim} onClick={() => onChange(true)} className={modeButton(isSkim)}>Skim · 2 min</button>
                <button type='button' aria-pressed={!isSkim} onClick={() => onChange(false)} className={modeButton(!isSkim)}>Full story</button>
            </div>
        </div>
    )
}
