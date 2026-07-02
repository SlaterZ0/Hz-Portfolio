import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Reveal } from './ui/reveal'
import { Briefcase } from 'lucide-react'

export const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Analyst',
      company: 'Deloitte Consulting SEA',
      period: 'June 2025 - Present',
      context: 'Technology & Transformation (T&T) · Enterprise Technology & Performance (ET&P) · Engineering-as-a-Service / Operate (ICDC) · Kuala Lumpur, Malaysia · Hybrid',
      bullets: [
        'Delivering the General Insurance Transformation project for Financial Services clients across Malaysia & Brunei',
        'Working within the T&T business unit under the ET&P portfolio, specializing in Engineering-as-a-Service / Operate (ICDC) delivery',
        'Applying JavaScript and TypeScript within the Financial Services and Insurance domain',
      ],
    },
    {
      title: 'Technology Intern',
      company: 'Deloitte Consulting SEA - Innovation Cloud & Development Centre (ICDC)',
      period: 'September 2024 - January 2025',
      context: 'Kuala Lumpur, Malaysia · Hybrid',
      bullets: [
        'Built a task management web application with drag-and-drop features and customizable boards to optimize team workflows',
        'Integrated Firebase for database management and backend connectivity with real-time synchronization',
        'Set up CI/CD pipelines with Docker and GitHub Actions to automate build, test, and deployment processes',
      ],
    },
    {
      title: 'Technical Engineer (Freelance)',
      company: 'Rdeq Prisma Sdn Bhd',
      period: 'December 2019 - February 2024',
      context: 'Kuala Lumpur, Malaysia · On-site · 4 years 3 months',
      bullets: [
        'Oversaw event operations when the manager was absent and resolved on-site issues',
        'Controlled visual content and assisted clients with technical problems',
        'Assembled and disassembled technical equipment',
      ],
    },
  ]

  return (
    <section className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <Reveal className="flex flex-col items-center text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            My professional journey across analyst, intern, and freelance roles
          </p>
        </Reveal>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-border" aria-hidden="true" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Reveal key={index} delay={index * 100} className="relative pl-14">
                <div className="absolute left-0 top-1.5 w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Briefcase className="h-4 w-4 text-primary" />
                </div>
                <Card className="transition-transform hover:-translate-y-1 hover:shadow-md">
                  <CardHeader>
                    <CardTitle>{exp.title}</CardTitle>
                    <CardDescription className="text-primary font-medium">{exp.company}</CardDescription>
                    <p className="text-sm text-muted-foreground">{exp.period}</p>
                    <p className="text-xs text-muted-foreground">{exp.context}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground">
                      {exp.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex}>{bullet}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
