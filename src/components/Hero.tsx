import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { Button } from './ui/button'

export const Hero: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = React.useState(0)
  const [displayText, setDisplayText] = React.useState('')
  const [isDeleting, setIsDeleting] = React.useState(false)

  const texts = [
    'Passionate software engineer specializing in cloud development and system transformation.',
    'Currently working on enterprise insurance systems at Deloitte\'s ICDC.',
    'Experienced in building innovative applications with modern web technologies.',
    'Creating solutions at the intersection of technology and creativity.',
  ]

  React.useEffect(() => {
    const currentFullText = texts[currentTextIndex]
    const typingSpeed = isDeleting ? 30 : 80
    const pauseTime = isDeleting ? 500 : 2000

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayText.length < currentFullText.length) {
          setDisplayText(currentFullText.slice(0, displayText.length + 1))
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), pauseTime)
        }
      } else {
        // Deleting
        if (displayText.length > 0) {
          setDisplayText(currentFullText.slice(0, displayText.length - 1))
        } else {
          // Move to next text
          setIsDeleting(false)
          setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length)
        }
      }
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, currentTextIndex, texts])

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Profile Image */}
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl">
              <img 
                src="/profile.jpg" 
                alt="Muhammad Hazim" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to initials if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.classList.add('bg-gradient-to-r', 'from-primary', 'to-blue-600', 'flex', 'items-center', 'justify-center');
                    parent.innerHTML = '<span class="text-4xl md:text-5xl font-bold text-white">MH</span>';
                  }
                }}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Muhammad Hazim
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Technology & Transformation Analyst @ Deloitte Consulting SEA
            </p>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto min-h-[3.5rem] flex items-center justify-center">
              {displayText}
              <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Button asChild size="lg" className="min-w-[200px]">
              <Link to="/projects" className="flex items-center justify-center">
                View My Work <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-w-[150px]">
              <Link to="/cv" className="flex items-center justify-center">
                <Download className="mr-2 h-4 w-4" />
                View CV
              </Link>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-8">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/SlaterZ0" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://linkedin.com/in/hazim-rizal" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:hazimrizal77@gmail.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
      </div>
    </section>
  )
}

