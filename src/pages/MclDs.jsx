import banner from '../assets/mclDs/00-banner.webp'
import danMallCourse from '../assets/mclDs/01-danMallCourse.webp'
import mclPages from '../assets/mclDs/02-mclPages.webp'
import pagesFigma from '../assets/mclDs/03-pagesFigma.webp'
import buttonsCollection from '../assets/mclDs/04-buttonsCollection.webp'
import formsCollection from '../assets/mclDs/05-formsCollection.webp'
import tokens from '../assets/mclDs/06-tokens.webp'
import buttonGif from '../assets/mclDs/07-buttonGif.gif'
import form from '../assets/mclDs/08-form.gif'
import table from '../assets/mclDs/09-table.gif'
import messagesGreyed from '../assets/mclDs/10-messagesGreyed.webp'
import messagesHalfBuilt from '../assets/mclDs/11-messagesHalfBuilt.webp'
import messagesCompleted from '../assets/mclDs/12-messagesCompleted.webp'
import darkMode from '../assets/mclDs/13-darkMode.gif'
import docs from '../assets/mclDs/13-docs.webp'
import darkModeJuxt from '../assets/mclDs/14-darkModeJuxt.webp'
import devMode from '../assets/mclDs/15-devMode.webp'
import inspector from '../assets/mclDs/16-inspector.webp'
import button from '../assets/mclDs/18-button.webp'
import reactWithButton from '../assets/mclDs/19-reactWithButton.webp'
import npm from '../assets/mclDs/20-npm.webp'
import importButton from '../assets/mclDs/21-importButton.webp'
import nextJs from '../assets/mclDs/22-nextJs.webp'
import certificate from '../assets/mclDs/23-certificate.webp'
import originalMessageCenter from '../assets/mclDs/24-original-message-center.png'

import {useState} from 'react'
import Chunk from '../components/Chunk'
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

// Pins on the light and dark Message Center, then on the coded button in Next.js.
const skimAnnotations = [
    {
        x: 43.3, y: 34.6,
        title: 'Buttons',
        text: 'Buttons appeared on 15 of the 16 pages I audited, more than any other component. I built one button component with variants for each style.',
    },
    {
        x: 7.6, y: 22.9,
        title: 'Forms',
        text: 'Forms appeared on 7 pages. The date inputs here come from the form component, with a calendar button and states built in.',
    },
    {
        x: 25.5, y: 45.2,
        title: 'Tables',
        text: 'The alerts table is built from the table component. With buttons, forms and tables alone I rebuilt half the Message Center in minutes instead of hours.',
    },
    {
        x: 59.5, y: 7,
        title: 'Dark mode from tokens',
        text: 'Every component uses semantic color tokens that reference a set of primitive colors. Because of that, dark mode was a few clicks away.',
    },
    {
        x: 40, y: 85.7,
        image: nextJs,
        alt: 'Next.js starter app rendering the New Message button imported from the design system package',
        title: 'The button, in code',
        text: 'I coded the button in React, published it to npm, then imported it into a React app and a Next.js app to check that it works and that its text can be changed.',
    },
]

const sections = [
    {id: 'introduction', label: 'Introduction'},
    {id: 'in-figma', label: 'A Design System in Figma'},
    {id: 'in-code', label: 'A Design System in Code'},
]

export default function MclDs(){

    const [isSkim, setIsSkim] = useState(true)

    return(
        <main>
            <CaseStudyHeader
                kicker='Case study · Mayo Clinic Laboratories'
                title='A design system MVP'
                subtitle="Practicing what I learned in Dan Mall's Design Systems University on the Mayo Clinic Labs website, in Figma and in code."
                note='A self-directed exercise using the mayocliniclabs.com website, not an official MCL project.'
                facts={[
                    {label: 'Role', value: 'UX Designer'},
                    {label: 'Components', value: 'Buttons, forms, tables, plus dark mode'},
                    {label: 'Tools', value: 'Figma variables, Dev Mode, Zeroheight, React, npm, Next.js'},
                ]}
                image={banner}
                imageAlt='Mayo Clinic Labs pages arranged side by side on a blue Figma canvas'
                imageClassName='object-cover object-center'
            >
                <ReadingModeToggle isSkim={isSkim} onChange={setIsSkim}/>
            </CaseStudyHeader>

            {isSkim ? (
                <TableOfContents key='skim' sections={skimSections}>
                    <section id='skim-problem' className='mb-0'>
                        <Beat number='01' label='The problem' title='The same button, built many different ways'>
                            <p className='max-w-2xl'>I audited the 16 most critical pages on mayocliniclabs.com and counted the components on each. Buttons appeared on 15 pages, forms and drop-downs on 7, search on 5, tables on 4 and cards on 3.</p>
                            <p className='max-w-2xl'>Collecting every instance side by side showed how much they varied.</p>
                            <div className='grid sm:grid-cols-2 gap-4'>
                                <ZoomImage src={buttonsCollection} alt='Audit of button instances from across the MCL site, annotated with styles common to all, most, some and few' caption='Buttons from across the site'/>
                                <ZoomImage src={formsCollection} alt='Audit of form instances from across the MCL site, annotated with shared and differing styles' caption='Forms from across the site'/>
                            </div>
                            <p className='mt-8 mb-0 max-w-2xl'>Much of that variation is redundant work for designers and developers, and this much variety in forms damages the trust users have in the MCL brand.</p>
                        </Beat>
                    </section>
                    <section id='skim-solution' className='mb-0'>
                        <Beat number='02' label='The solution' title='The Message Center, rebuilt from components'>
                            <p className='max-w-2xl'>I created color tokens with Figma variables and built three components: buttons, forms and tables. As a proof of concept, I rebuilt half the Message Center with them and finished the rest with custom designs. I also documented the system in Zeroheight and published a button to npm.</p>
                            <p className='mb-0 max-w-2xl'>Select a pin to see each piece.</p>
                            <AnnotatedScreenshot image={darkModeJuxt} alt='Message Center rebuilt from components, in light mode and dark mode side by side' notes={skimAnnotations}/>
                        </Beat>
                    </section>
                </TableOfContents>
            ) : (
            <TableOfContents key='full' sections={sections}>
                <section id='introduction'>
                    <h2 className='mt-12'>A Design System for Mayo Clinic Labs</h2>
                    <Chunk imageUrl={ danMallCourse } alt="Design Systems 101 course page from Design Systems University, with an About the Instructor section on Dan Mall">
                        I recently took a course on Design Systems University by Dan Mall, an expert in and pioneer of design systems.
                    </Chunk>
                    <p>For the uninitiated, a design system is <span className='block mt-4 italic text-gray-500 font-normal'>“A connected, package-managed, version-controlled software product that contains the smallest set of components and guidelines a particular organization needs to make digital products consistently, efficiently, and happily.”</span></p>
                    <p>At the time of this writing, I am a UX Designer at Mayo Clinic Labs, so I thought using the mayocliniclabs.com website would be an instructive exercise upon which to practice building a design system. In the following case study, I will guide you through the process I took to build a design system in design and in code.</p>
                </section>
                <section id='in-figma'>
                    <h2>A Design System in Figma</h2>
                    <Chunk imageUrl={mclPages} alt="Screenshots of the highest-traffic Mayo Clinic Labs pages collected in Figma">
                        Let’s build a design system for MCL in Figma! We’ll start by <span>documenting</span> the pages from MCL that represent the highest trafficked and most critical pages on the website.
                    </Chunk>
                    <Chunk imageUrl={pagesFigma} alt="Figma pages list: MCL Pilot (16 pages), buttons (15), forms (7), drop-downs (7), search (5), tables (4), cards (3)">
                        Now let’s visually scan these pages for components and make a list  of the different common components that appear throughout the pages. Let’s also make a note of the number of pages in which each component appears.
                    </Chunk>
                    <p>When it comes time to building components, this process will help us determine which components will save future designers and developers the most time.</p>
                    <Chunk imageUrl={buttonsCollection} alt="Audit of button instances from across the MCL site, annotated with styles common to all, most, some and few" caption="Audit of MCL buttons. Note how much variation there is between buttons. Much of this reflects redundant work that could be streamlined.">
                        Now, let’s gather different instances of each component to gauge the degree of variation that exists. We’ll also make a note of which stylings and elements are common to all, most, some, and few of the component instances.
                    </Chunk>
                    <Chunk imageUrl={formsCollection} alt="Audit of form instances from across the MCL site, annotated with shared and differing styles" caption="Audit of MCL forms. In addition to adding hundreds of hours of labor to designer and developer workflows, this much variety in forms damages the trust that the user has in the MCL brand." />
                    <Chunk imageUrl={tokens} alt="Figma variables table of semantic color tokens for text, surface and border, with light and dark values referencing primitives">
                        Before we take off creating components, let’s create tokens — essential for any modern design system - using Figma’s Variables feature.
                    </Chunk>
                    <p>These tokens, which have semantic names for color, reference “source of truth” colors called Primitives. Soon, you’ll see how much power and flexibility this gives the design system.</p>
                    <p>Applying these color tokens as we go, let’s build some components. I chose three components to build out: <span>buttons</span>, <span>forms</span>, and <span>tables</span>.</p>
                    <div className="grid grid-cols-1 mb-8">
                        <Chunk imageUrl={buttonGif} alt="Button component cycling through its variants in Figma" />
                        <Chunk imageUrl={form} alt="Date input component with a calendar button cycling through its states in Figma" />
                        <Chunk imageUrl={table} alt="Table component being assembled in Figma" />
                    </div>
                    <p>Now, let’s see the payoff! Let’s select a page-- the Message Center page in MCL-- to recreate using components as a proof of concept for this design system.</p>
                    <Chunk imageUrl={originalMessageCenter} alt="Original Message Center page on the Mayo Clinic Labs website" caption="Original Message Center page"/>
                    <div className="flex gap-2 w-full items-center mb-8">
                        <img src={messagesGreyed} alt="Message Center page greyed out as a reference layer" className='min-w-0 bg-gray-200'/>
                        <p className='text-[2rem]'>&rarr;</p>
                        <img src={messagesHalfBuilt} alt="Message Center page half rebuilt with button, form and table components over the greyed reference" className='min-w-0 bg-gray-200'/>
                    </div>
                    <Chunk imageUrl={messagesCompleted} alt="Message Center page fully rebuilt with components, outlined in Figma">
                        Using just button, form, and table components, we recreated half the messages page in record time! This turned a task that ordinarily would have taken hours into minutes. And it made the consistency of design elements in the page less prone to human error. Not to mention the vastly greater number of hours that we can save designers and developers in the future, since we can reuse these components to build future products!
                    </Chunk>
                    <p className='mt-8'>Let’s build the rest of the page out using customs designs, just for good measure!</p>
                    <Chunk imageUrl={docs} alt="Design system documentation site in Zeroheight, with a page on building the Messages page from button, form and table components">While we’re building out the page, let’s start creating a reference website to document our design system. This will help convey its advantages to other team members so that they want to adopt it!</Chunk>
                    <Chunk imageUrl={darkMode} alt="Message Center switching from light mode to dark mode" hasBoxShadow={false}>What ever happened to those pesky tokens? Well, since we applied them to our reusable components while we were designing upfront, something really cool is just a few clicks away...</Chunk>
                    <p>Introducing MCL Dark Mode!</p>
                    <div className="flex-row">
                        <Chunk imageUrl={darkModeJuxt} alt="Message Center in light mode and dark mode side by side"/>
                    </div>
                    <Chunk imageUrl={devMode} alt="Figma Dev Mode with handoff notes annotating the Message Center">
                        Let’s open Dev Mode in Figma and leave some notes for our developers so that we can ensure a  smooth handoff process (as smooth as it can be, at least).
                    </Chunk>
                </section>
                <section id='in-code'>
                    <h2>A Design System in Code</h2>
                    <p>In addition to taking substantial first steps to create a design system for MCL based in Figma, it is also important to do so in code. I am not a front-end developer (yet), but I think it’s important for designers to better understand the process that developers go through to create design systems in code. So let’s do that.</p>
                    <Chunk imageUrl={inspector} alt="Chrome Developer Tools inspecting a button on the live Message Center page">Let’s start simply, by picking one instance of a button from our Message Center page. Let’s open up the Developer Tools to get more information on its HTML and CSS properties.</Chunk>
                    <p>Now, let’s create a React app. This will test whether the button component we build in code will actually work on the Web.</p>
                    <Chunk imageUrl={button} alt="VS Code with the React Button component code">
                        Now, let’s code a button using HTML, CSS, JS, and React.
                    </Chunk>
                    <ZoomImage src={reactWithButton} alt="React starter screen with the blue MCL button rendered beneath the logo" className='mb-14 max-w-md'/>
                    <Chunk imageUrl={npm} alt="The mcl-design-system-react package published on npm" caption="In this example, let’s use NPM, or Node Package Manager, a popular choice for design systems.">We did it! Now, let’s take the very first step in creating a design system in code by uploading our files to a Package Manager.</Chunk>
                    <Chunk imageUrl={importButton} alt="Code importing the Button from the design system package, with the key lines highlighted" caption="The key lines of code that import the button from our design system and insert it into the page are highlighted.">Let’s run one more test to ensure that our design system is usable by any programmer, regardless of the framework. We’ll also edit the text to make sure it’s modifiable.</Chunk>
                    <Chunk imageUrl={nextJs} alt="Next.js starter app rendering the imported design system button">
                        This time, we’ll see if the button appears on a Next.js app.
                    </Chunk>
                    <Chunk imageUrl={certificate} alt="Design Systems University certificate of completion for Design Systems 101, awarded to David Jelke">
                        It worked! We have successfully built a design system in Figma and in code. Thanks for following along!
                    </Chunk>
                </section>
            </TableOfContents>
            )}
        </main>
    )
}