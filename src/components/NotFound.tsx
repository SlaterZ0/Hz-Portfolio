import React from 'react'
import { Link } from 'react-router-dom'
import { Home as HomeIcon } from 'lucide-react'
import { Button } from './ui/button'

export const NotFound: React.FC = () => {
  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 px-4">
      <div className="container mx-auto flex flex-col items-center text-center space-y-6">
        <p className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
          404
        </p>
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold">Page Not Found</h1>
          <p className="text-muted-foreground max-w-md">
            The page you're looking for doesn't exist or may have been moved.
          </p>
        </div>
        <Button asChild size="lg">
          <Link to="/" className="flex items-center justify-center">
            <HomeIcon className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </section>
  )
}
