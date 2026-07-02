import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Reveal } from './ui/reveal'
import { Code2, Palette, Zap } from 'lucide-react'

export const About: React.FC = () => {
  const features = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code following best practices.',
    },
    {
      icon: Palette,
      title: 'Modern Design',
      description: 'Creating beautiful and intuitive user interfaces with attention to detail.',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Building fast and optimized applications that provide great user experience.',
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <Reveal className="flex flex-col items-center text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Technology & Transformation Analyst at Deloitte Consulting SEA, with a Software Engineering background from
            Universiti Kebangsaan Malaysia specializing in Multimedia System Development
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Reveal className="space-y-4">
            <h3 className="text-2xl font-semibold">My Journey</h3>
            <p className="text-muted-foreground leading-relaxed">
              I graduated with a Bachelor's degree in Software Engineering (Multimedia System Development) with Honours
              from UKM, having maintained a CGPA of 3.56 and achieved Dean's List recognition for 3 out of 7 semesters.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              During my time at university, I served as Vice President of the Interaction Multimedia Club,
              where I honed my leadership skills and collaborated with teams on various multimedia projects.
              I'm constantly learning and adapting to new technologies, always eager to solve complex problems with creativity and efficiency.
            </p>
          </Reveal>

          <Reveal className="space-y-4" delay={120}>
            <h3 className="text-2xl font-semibold">What I Do</h3>
            <p className="text-muted-foreground leading-relaxed">
              Currently working as an Analyst within Deloitte Consulting SEA's Technology & Transformation (T&T) business unit,
              under the Enterprise Technology & Performance (ET&P) portfolio, delivering Engineering-as-a-Service / Operate (ICDC)
              work on the General Insurance Transformation project across Malaysia & Brunei. I specialize in building full-stack
              web applications using React, TypeScript, Spring Boot, and Firebase.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My experience extends to mobile development with Android Studio, AR development with Unity, and cloud
              technologies including Docker and Apache Kafka. I'm passionate about creating innovative solutions that
              bridge technology and creativity, with a focus on enterprise system transformation and cloud development.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Reveal key={index} delay={index * 100}>
              <Card className="text-center h-full transition-transform hover:-translate-y-1 hover:shadow-md">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

