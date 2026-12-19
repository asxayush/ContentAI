import { Card, CardContent } from '@/components/ui/card'
import Navbar from '@/components/ui/Navbar'
import { ArrowRight, FileText, Film, Play } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const tools = [
  { title: "Blog Generator", icon: FileText, type: "BLOG" },
  { title: "YT DESCRIPTION", icon: Play, type: "YT_DESCRIPTION" },
  { title: "Social Captions", icon: Film, type: "SOCIAL_CAPTION" }
]

function Dashboard({ onLogout }) {
  return (
    <div className='min-h-screen bg-background'>
      <Navbar setUser={onLogout} />
      <main className='mx-auto w-full max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8'>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {tools.map(({ title, icon: Icon, type }) => (
            <Link key={title} to={`/generate?type=${type}`}>
              <Card className="group bg-gray-800 text-white hover:border-foreground/30">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className='flex size-11 items-center justify-center rounded-lg bg-muted text-black'>
                    <Icon size={21} />
                  </div>
                  <h1 className='flex-1 font-medium'>{title}</h1>
                  <ArrowRight size='18'/>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Dashboard 