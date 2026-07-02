import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Reveal } from './ui/reveal'
import { useAppSelector } from '@/store/hooks'

export const Skills: React.FC = () => {
  const skills = useAppSelector((state) => state.portfolio.skills)

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, typeof skills>)

  return (
    <section className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <Reveal className="flex flex-col items-center text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Technologies and tools I work with to bring ideas to life
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(groupedSkills).map(([category, categorySkills], catIndex) => (
            <Reveal key={category} delay={catIndex * 100}>
              <Card className="h-full transition-transform hover:-translate-y-1 hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-xl">{category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categorySkills.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all duration-500 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

