import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, Phone, MapPin, Linkedin, Github, GraduationCap, Briefcase, Award, Code, Printer, Download, BadgeCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const CV: React.FC = () => {
  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // Trigger print dialog with focus on "Save as PDF"
    window.print()
  }

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Action Buttons */}
        <div className="mb-6 flex justify-end gap-3 print:hidden">
          <Button onClick={handlePrint} variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Print CV
          </Button>
          <Button onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Save as PDF
          </Button>
        </div>

        {/* CV Container */}
        <div className="bg-background border rounded-lg shadow-lg p-8 print:p-6 print:shadow-none print:border-none">
          {/* Header Section */}
          <div className="text-center mb-6 pb-4 border-b print:mb-4 print:pb-3">
            <h1 className="text-4xl font-bold mb-2 print:text-3xl print:mb-1">Muhammad Hazim bin Mohd Rizal</h1>
            <p className="text-xl text-muted-foreground mb-4 print:text-base print:mb-2">Technology & Transformation Analyst | Frontend / Full-Stack Developer</p>
            
            <div className="flex flex-wrap justify-center gap-3 text-sm print:text-xs print:gap-2">
              <div className="flex items-center gap-1 print:gap-0.5">
                <MapPin className="h-3 w-3 print:h-2.5 print:w-2.5" />
                <span>Kuala Lumpur, Malaysia</span>
              </div>
              <div className="flex items-center gap-1 print:gap-0.5">
                <Mail className="h-3 w-3 print:h-2.5 print:w-2.5" />
                <a href="mailto:hazimrizal77@gmail.com" className="hover:text-primary">
                  hazimrizal77@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-1 print:gap-0.5">
                <Phone className="h-3 w-3 print:h-2.5 print:w-2.5" />
                <a href="tel:+60193836092" className="hover:text-primary">
                  +60 19-383 6092
                </a>
              </div>
              <div className="flex items-center gap-1 print:gap-0.5">
                <Linkedin className="h-3 w-3 print:h-2.5 print:w-2.5" />
                <a href="https://linkedin.com/in/hazim-rizal" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  linkedin.com/in/hazim-rizal
                </a>
              </div>
              <div className="flex items-center gap-1 print:gap-0.5">
                <Github className="h-3 w-3 print:h-2.5 print:w-2.5" />
                <a href="https://github.com/SlaterZ0" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  github.com/SlaterZ0
                </a>
              </div>
            </div>
          </div>

          {/* Summary Section */}
          <section className="mb-5 print:mb-3">
            <div className="flex items-center gap-2 mb-2 print:mb-1.5">
              <Award className="h-4 w-4 text-primary print:h-3 print:w-3" />
              <h2 className="text-xl font-bold print:text-lg">Summary</h2>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed print:text-xs print:leading-snug">
              Technology & Transformation Analyst at Deloitte Consulting SEA (Financial Services — General Insurance), with a
              Software Engineering degree from UKM (Honours, CGPA 3.56). Experienced in both analytical work — reviewing
              specifications, creating test plans, and managing software quality — and full-stack development using
              JavaScript (ReactJS), TypeScript, Node.js, Java (Spring Boot), Firebase, and MySQL. Certified in React,
              TypeScript, Firebase, Apache Kafka, Docker, and Software Architecture. Seeking a Business Analyst or
              Frontend / Full-Stack Developer role.
            </p>
          </section>

          {/* Work Experience Section */}
          <section className="mb-5 print:mb-3">
            <div className="flex items-center gap-2 mb-2 print:mb-1.5">
              <Briefcase className="h-4 w-4 text-primary print:h-3 print:w-3" />
              <h2 className="text-xl font-bold print:text-lg">Experience</h2>
            </div>

            <div className="space-y-3 print:space-y-2">
              <div>
                <h3 className="text-base font-semibold print:text-sm">Analyst</h3>
                <p className="text-sm text-primary font-medium print:text-xs">Deloitte Consulting SEA</p>
                <p className="text-xs text-muted-foreground mb-1">June 2025 - Present</p>
                <p className="text-xs text-muted-foreground mb-1 print:text-[11px]">
                  Technology & Transformation (T&T) · Enterprise Technology & Performance (ET&P) · Engineering-as-a-Service / Operate (ICDC) · Kuala Lumpur, Malaysia · Hybrid
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-0.5 print:text-xs">
                  <li>Sector: Financial Services | Industry: Insurance | Sub-sector: General Insurance | Geography: Malaysia & Brunei | Project: General Insurance Transformation</li>
                  <li>Working across Southeast Asia within the T&T business unit under the ET&P portfolio, specializing in Engineering-as-a-Service / Operate (ICDC) delivery</li>
                  <li>Applied JavaScript and TypeScript within the Financial Services and Insurance domain as part of the General Insurance Transformation project</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold print:text-sm">Technology Intern</h3>
                <p className="text-sm text-primary font-medium print:text-xs">Deloitte Consulting SEA - Innovation Cloud & Development Centre (ICDC)</p>
                <p className="text-xs text-muted-foreground mb-1">September 2024 - January 2025</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-0.5 print:text-xs">
                  <li>Developed a task management web application with drag-and-drop features and customizable boards to optimize team workflows</li>
                  <li>Integrated Firebase for database management and backend connectivity, ensuring seamless data storage and real-time synchronization</li>
                  <li>Set up CI/CD pipelines with Docker and GitHub Actions to automate build, test, and deployment processes</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold print:text-sm">Technical Engineer (Freelance)</h3>
                <p className="text-sm text-primary font-medium print:text-xs">Rdeq Prisma Sdn Bhd</p>
                <p className="text-xs text-muted-foreground mb-1">December 2019 - February 2024</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-0.5 print:text-xs">
                  <li>Oversaw operations when the manager was absent and solved problems that occurred during events</li>
                  <li>Controlled visual content and assisted clients with technical problems</li>
                  <li>Assembled and disassembled technical parts</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section className="mb-5 print:mb-3">
            <div className="flex items-center gap-2 mb-2 print:mb-1.5">
              <Code className="h-4 w-4 text-primary print:h-3 print:w-3" />
              <h2 className="text-xl font-bold print:text-lg">Projects</h2>
            </div>

            <div className="space-y-2.5 print:space-y-1.5">
              <div>
                <h3 className="text-base font-semibold print:text-sm">E-Resq — University Emergency Response System</h3>
                <p className="text-xs text-muted-foreground mb-0.5">October 2022 - October 2023</p>
                <p className="text-sm text-muted-foreground print:text-xs">Developed a university-centric emergency system platform for students to get help during any emergency. As analyst and test manager, reviewed specifications, created detailed test plans, and oversaw testing for security, reliability, and functionality. <span className="font-medium">Tech: React, Node.js, MySQL, Firebase</span></p>
              </div>

              <div>
                <h3 className="text-base font-semibold print:text-sm">Trading Card Inventory System — Web Development Project</h3>
                <p className="text-xs text-muted-foreground mb-0.5">July 2023</p>
                <p className="text-sm text-muted-foreground print:text-xs">Web application serving as an inventory system for a trading card store, with an interactive UI for managing products and a MySQL database for product information. <span className="font-medium">Tech: PHP, MySQL, HTML, JavaScript</span></p>
              </div>

              <div>
                <h3 className="text-base font-semibold print:text-sm">Didik Lakar — Augmented Reality Educational App</h3>
                <p className="text-xs text-muted-foreground mb-0.5">October 2023 - July 2024</p>
                <p className="text-sm text-muted-foreground print:text-xs">Educational Android mobile application for special education students to learn letters and objects using AR technology. <span className="font-medium">Tech: Android Studio, Unity, C#, Java</span></p>
              </div>
            </div>
          </section>

          {/* Certifications Section */}
          <section className="mb-5 print:mb-3">
            <div className="flex items-center gap-2 mb-2 print:mb-1.5">
              <BadgeCheck className="h-4 w-4 text-primary print:h-3 print:w-3" />
              <h2 className="text-xl font-bold print:text-lg">Certifications</h2>
            </div>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-0.5 print:text-xs">
              <li>React with Redux — Udemy | October 2024</li>
              <li>TypeScript Crash Course — Udemy | September 2024</li>
              <li>Firebase in Depth — Udemy | October 2024</li>
              <li>Ultimate Docker Fast-Track: Beginner to Advanced — Udemy | September 2024</li>
              <li>Apache Kafka 3.0 Ecosystem — Core Concepts, Real World Java Producers/Consumers & Big Data Architecture — Udemy | January 2025</li>
              <li>Software Architecture & Design of Modern Large Scale Systems — Udemy | January 2025</li>
              <li>Software Architecture: From Developer to Architect — LinkedIn Learning | January 2025</li>
              <li>Project Management Foundations — LinkedIn Learning | June 2025</li>
            </ul>
          </section>

          {/* Skills Section */}
          <section className="mb-5 print:mb-3">
            <h2 className="text-xl font-bold mb-2 print:text-lg print:mb-1.5">Skills</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 print:gap-2 print:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold mb-1 print:text-xs print:mb-0.5">Frontend</h3>
                <p className="text-muted-foreground text-xs print:text-[10px] print:leading-tight">
                  JavaScript (ReactJS), TypeScript (ReactTS), HTML, CSS, Redux
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-1 print:text-xs print:mb-0.5">Backend & Databases</h3>
                <p className="text-muted-foreground text-xs print:text-[10px] print:leading-tight">
                  Node.js, Java (Spring Boot), PHP, MySQL, Firebase (Cloud Firestore), Apache Kafka, C#
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-1 print:text-xs print:mb-0.5">DevOps & Tools</h3>
                <p className="text-muted-foreground text-xs print:text-[10px] print:leading-tight">
                  Docker, GitHub Actions, Git, VS Code, Android Studio, XAMPP, VB.Net, Linux
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-1 print:text-xs print:mb-0.5">Design & Creative</h3>
                <p className="text-muted-foreground text-xs print:text-[10px] print:leading-tight">
                  Figma, Canva, Adobe Premiere Pro, DaVinci Resolve, Unity, Autodesk 3ds Max, Microsoft Office Suite
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-1 print:text-xs print:mb-0.5">Languages</h3>
                <p className="text-muted-foreground text-xs print:text-[10px] print:leading-tight">
                  Malay (Native / Bilingual), English (Professional Working Proficiency), Chinese (Conversational)
                </p>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section className="mb-5 print:mb-3">
            <div className="flex items-center gap-2 mb-2 print:mb-1.5">
              <GraduationCap className="h-4 w-4 text-primary print:h-3 print:w-3" />
              <h2 className="text-xl font-bold print:text-lg">Education</h2>
            </div>

            <div className="space-y-3 print:space-y-2">
              <div>
                <h3 className="text-base font-semibold print:text-sm">Universiti Kebangsaan Malaysia (UKM)</h3>
                <p className="text-xs text-muted-foreground mb-1">October 2021 - October 2025</p>
                <p className="text-sm font-medium print:text-xs">Bachelor of Software Engineering (Multimedia System Development) with Honours</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-0.5 print:text-xs print:mt-0.5">
                  <li>CGPA: 3.56 | Dean's List (3/7 Semesters) | Vice President, Interaction Multimedia Club (November 2022 - November 2023)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold print:text-sm">Negeri Sembilan Matriculation College (KMNS)</h3>
                <p className="text-xs text-muted-foreground">Pre-University — Science Module 2 | May 2019 - April 2021 | CGPA: 3.42</p>
              </div>
            </div>
          </section>

          {/* References Section */}
          <section>
            <h2 className="text-xl font-bold mb-2 print:text-lg print:mb-1.5">References</h2>
            <div>
              <p className="text-sm font-semibold print:text-xs">Ts. Dr. Azura binti Ishak</p>
              <p className="text-xs text-muted-foreground print:text-[10px]">Supervisor, Faculty of Information Science & Technology, Universiti Kebangsaan Malaysia</p>
              <p className="text-xs text-muted-foreground mt-0.5 print:text-[10px]">
                03-8921 4881 | <a href="mailto:azura@ukm.edu.my" className="hover:text-primary">azura@ukm.edu.my</a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

