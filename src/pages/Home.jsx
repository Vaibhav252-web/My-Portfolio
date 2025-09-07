import React from 'react'
import { ThemeToggle } from '../component/ThemeToggle'
import { StarBackground } from '../component/StarBackground'
import { Navbar } from '../component/NavBar'
import { HeroSection } from '../component/HeroSection'
import { AboutSection } from '../component/AboutSection'
import { SkillsSection } from '../component/SkillsSection'
import { ProjectsSection } from '../component/ProjectsSection'
import { ContactSection } from '../component/Contactsection'
import { Footer } from '../component/Footer'

const Home = () => {
    return (
        <div >

            {/* Theme toggel */}
            <ThemeToggle />

            {/* Background effects */}
            <StarBackground />


            {/* navbar */}
            <Navbar />


            {/* main content */}
            <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <ContactSection />
            </main>

            {/* footer */}
            <Footer />

        </div>
    )
}

export default Home
