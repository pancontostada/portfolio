import researchHero from '../assets/mclResearch/research-hero.webp'
import meetTheTeam from '../assets/mclResearch/meetTheTeam.webp'
import projectBrief from '../assets/mclResearch/projectBrief.webp'
import discussionGuide from '../assets/mclResearch/discussionGuide.webp'
import mockup from '../assets/mclResearch/mockup.png'
import interview from '../assets/mclResearch/interview.png'
import dataTables from '../assets/mclResearch/dataTables.png'
import userCards from '../assets/mclResearch/userCards.webp'
import quoteMap from '../assets/mclResearch/quoteMap.webp'
import slides from '../assets/mclResearch/slides.webp'
import recommendations from '../assets/mclResearch/recommendations.gif'

import {useState} from 'react'
import Step from '../components/Step'
import TableOfContents from '../components/TableOfContents'
import CaseStudyHeader from '../components/CaseStudyHeader'
import Beat from '../components/Beat'
import ReadingModeToggle from '../components/ReadingModeToggle'
import ZoomImage from '../components/ZoomImage'
import AnnotatedScreenshot from '../components/AnnotatedScreenshot'

const skimSections = [
    {id: 'skim-problem', label: 'The problem'},
    {id: 'skim-solution', label: 'The solution'},
]

// Pins on four report slides, then on the recommendations handed to developers.
const skimAnnotations = [
    {
        x: 33.5, y: 6.6,
        title: 'Clear headlines',
        text: 'I group findings under headlines that state the takeaway, so the team can skim a report and still know what we learned.',
    },
    {
        x: 59, y: 25.4,
        title: 'Quotes tied to the screen',
        text: 'Participant quotes point to the part of the UI they are about, here the Alerts table, so feedback stays in context.',
    },
    {
        x: 5, y: 84.5,
        title: 'Task metrics',
        text: 'Each task gets numbers alongside the quotes. Asked where they would find out about the tests MCL offers, 43% of users reached the correct destination and 29% got there without backtracking; the task took 20 seconds on average.',
    },
    {
        x: 60.6, y: 86,
        title: 'Patterns across participants',
        text: 'Quotes from several participants are grouped under one finding: most regard the test catalog as the most critical thing they are looking for, and find the A–Z keypad pointless.',
    },
    {
        x: 50, y: 75,
        image: recommendations,
        alt: 'Animation stepping through annotated recommendation screens for the developers',
        title: 'Recommendations developers can build',
        text: 'Referencing the findings, I modify the existing UI into annotated recommendations and hand those to developers.',
    },
]

const sections = [
    {id: 'intro', label: 'Intro'},
    {id: 'discover', label: 'Discover'},
    {id: 'design', label: 'Design'},
    {id: 'deliver', label: 'Deliver'},
    {id: 'appendix', label: 'Appendix'},
]

export default function MclResearch(){

    const [isSkim, setIsSkim] = useState(true)

    // Shared by the full story and skim mode.
    const storyExcerpt = (
        <figure className='m-0 p-6 md:p-8 rounded-xl border border-gray-200 bg-stone-50'>
            <blockquote className='m-0 flex flex-col gap-4 font-serif text-lg md:text-xl leading-8 text-gray-900'>
                <p className='m-0'>On a cold Boston night Dec 27th 2023, Laura Loeb, a Lab Director at the University of Worthington, sent an email to Grace Mills, a Customer Service Representative at Mayo Clinic Labs, asking for help.</p>
                <p className='m-0'>Their email thread snowballed in size and engulfed many MCL employees, eventually illuminating a product gap and the need for a feature whereby clients could create more complex Notification Rules.</p>
            </blockquote>
            <figcaption className='caption text-gray-500'>Excerpt from the project brief</figcaption>
        </figure>
    )

    return(
        <main>
            <CaseStudyHeader
                kicker='Case study · Mayo Clinic Laboratories'
                title='Usability testing at MCL'
                subtitle='How I run research, from story-driven briefs to recommendations developers can build.'
                facts={[
                    {label: 'Role', value: 'UX Designer'},
                    {label: 'Team', value: 'UI designer, behavioral scientist, relationship builder, interviewer, front-end engineer, product owners'},
                    {label: 'Methods', value: 'Moderated usability tests, tree testing, card sorting, A/B tests'},
                    {label: 'Participants', value: '4-6 users per project'},
                ]}
                image={researchHero}
                imageAlt='User persona cards fanned out over the Mayo Clinic Labs homepage'
                imageClassName='object-contain bg-tint'
            >
                <ReadingModeToggle isSkim={isSkim} onChange={setIsSkim}/>
            </CaseStudyHeader>

            {isSkim ? (
                <TableOfContents key='skim' sections={skimSections}>
                    <section id='skim-problem' className='mb-0'>
                        <Beat number='01' label='The problem' title='One email thread exposed a product gap'>
                            <p className='max-w-2xl'>Pain points rarely arrive as tidy requirements. In one project, they started with a single email.</p>
                            <div className='max-w-2xl'>{storyExcerpt}</div>
                            <p className='mt-8 max-w-2xl'>I frame pain points like this as a story so the whole team can empathize with the people behind them. Then I gather everything about the potential feature into a project brief: a goal statement, user criteria, a flow of the current process, and the questions we want answered.</p>
                            <ZoomImage className='max-w-3xl' src={projectBrief} alt='Pages of the Invite to Register project brief fanned out, next to a diagram of the current Notification Rules process' caption='The project brief for Invite to Register'/>
                        </Beat>
                    </section>
                    <section id='skim-solution' className='mb-0'>
                        <Beat number='02' label='The solution' title='Findings the team can act on'>
                            <p className='max-w-2xl'>From the brief, I write a discussion guide, build prototypes with the UI designer and test them with 4-6 users per project. I've led 7 moderated usability tests and 3 asynchronous ones, including tree testing, card sorting and A/B tests.</p>
                            <p className='mb-0 max-w-2xl'>Select a pin to see how I report findings and turn them into recommendations.</p>
                            <AnnotatedScreenshot image={slides} alt='Report slides with findings such as Peripheral finding: the megamenu is too big, and stats of 43%, 29% and 20s' notes={skimAnnotations}/>
                        </Beat>
                    </section>
                </TableOfContents>
            ) : (
            <TableOfContents key='full' sections={sections}>
                <section id='intro'>
                    <h2 className='mt-8'>Intro</h2>
                    <h3>Meet <i>the team </i></h3>
                    <img src={meetTheTeam} alt="Project team: UX Designer/Project Manager, UI Designer, Behavioral Scientist, Relationship Builder, Interviewer, Front-End Engineer and four Product Owners" className='mx-auto mt-8 mb-12'/>
                </section>
                <section id='discover'>
                    <h2>Discover</h2>
                    <p className='-mt-4 mb-10 text-sm leading-6 font-bold uppercase tracking-widest text-gray-500'>Example project: Invite to Register for Notification Rules</p>
                    <Step
                        number={1}
                        title='Story'
                        media={storyExcerpt}
                    >
                        I begin usability testing by deeply understanding where product pain points come from and <span className='text-blue-500 font-bold'>framing it as a story</span>, such as this excerpt from a previous project brief (usually in a different font). This helps everyone on the team empathize with our users and give a face to the faceless.
                    </Step>
                    <Step number={2} title='Project brief' image={projectBrief} alt="Pages of the Invite to Register project brief fanned out, next to a diagram of the current Notification Rules process">
                        I gather all aspects of a potential feature into a <span className="text-blue-500 font-bold">project brief</span> to create alignment. This includes a goal statement, user criteria, a flow of the current process, and a list of questions we want answered.
                    </Step>
                    <Step number={3} title='Discussion guide' image={discussionGuide} alt="Pages of the interview discussion guide fanned out, next to a page pairing Send Results modal screenshots with interview questions">
                        I then write a <span>discussion guide</span> that walks each participant through the prototype screen by screen, with questions and follow-up probes for every step.
                    </Step>
                </section>
                <section id='design'>
                    <h2>Design</h2>
                    <Step number={4} title='Prototypes' image={mockup} alt="Figma file with four prototype flows for the Notifications feature, linked by prototype connections" framed>
                        The UI Designer and myself then work together to create wireframes, mockups, and prototypes on Figma in order to test with users. For one project, I created four different flows with spaghetti-like prototype links for our Notifications feature.
                    </Step>
                    <Step number={5} title='Interviews' image={interview} alt="Remote usability session: a blurred cytotechnologist participant beside the Mayo Clinic Labs site being tested" framed>
                        I then work with the Interviewer to select, schedule, invite, and test with 4-6 users per project.
                    </Step>
                    <Step number={6} title='Analysis' image={dataTables} alt="Spreadsheet of participant roles, organizations and quotes, grouped by search results page, search bar and reflections">
                        I organize all user data first into a spreadsheet, for the sake of documentation, with quotes as comma-separated values.
                    </Step>
                    <Step number={7} title='User cards' image={userCards} alt="Six user cards for participants including Patricia, Sarah, Belinda, Caleb and Harriet, each with a photo, role and key quotes">
                        For some projects, I also make “user cards” that help the rest of the org better understand and empathize with our users. This sets us up nicely as we begin to craft personas.
                    </Step>
                </section>
                <section id='deliver'>
                    <h2>Deliver</h2>
                    <Step stacked number={8} title='Quote map' image={quoteMap} alt="Homepage wireframe with participant quotes pinned to the sections they describe">
                        I visually map user quotes onto each section of a wireframe, allowing the team to contextualize feedback in an intuitive way.
                    </Step>
                    <Step stacked number={9} title='Findings' image={slides} alt="Report slides with findings such as Peripheral finding: the megamenu is too big, and stats of 43%, 29% and 20s">
                        In reports, I then categorize findings under <span>clear headlines</span> that provide takeaways for each section/sub-feature.
                    </Step>
                    <Step stacked number={10} title='Recommendations' image={recommendations} alt="Animation stepping through annotated recommendation screens for the developers">
                        Referencing these findings, I then modify existing UIs to provide the clearest, most evidence-backed recommendations possible to hand off to developers.
                    </Step>
                </section>
                <section id='appendix'>
                    <h2>Appendix</h2>
                    <ul className='list-disc pl-4'>
                        <li>I've led 7 Moderated Usability Tests , covering homepage, site search, navigation and other common website features.</li>
                        <li>I've led 3 Asynchronous Usability Tests, including tree testing, card sorting, and A/B Tests.</li>
                    </ul>
                </section>
            </TableOfContents>
            )}
        </main>
    )
}
