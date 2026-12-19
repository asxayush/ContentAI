import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import Navbar from '@/components/ui/Navbar'
import { Textarea } from '@/components/ui/textarea'
import { Button, Input } from '@base-ui/react'
import { FileText, Film, Icon, Play, Sparkle } from 'lucide-react'
import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const tools = [
  { title: "Blog Generator", id: FileText, type: "BLOG" },
  { title: "YT DESCRIPTION", id: Play, type: "YT_DESCRIPTION" },
  { title: "Social Captions", id: Film, type: "SOCIAL_CAPTION" }
]

function GenerateContent() {
  const [searchParams] = useSearchParams()
  const [type, setType] = useState(searchParams.get("type") || "BLOG")

  return (
    <div className='min-h-screen bg-background'>
      <Navbar setUser={onLogout} />

      <main className='mx-auto max-w-3xl space-y-6 p-4 py-8 sm:p-6'>
        <div className='flex flex-wrap gap-2'>
          {tools.map(({ title, id, icon: Icon }) => (
            <Button key={id} type='button' variant={type === id ? "default" : "outline"} onClick={() => setType(id)}
              className='gap-2'
            >
              <Icon size={16} />
              {title}
            </Button>
          ))}
        </div>

        <Card>
          <CardContent>
            <form className='space-y-5'>
              <div className='space-y-2'>
                <Label htmlFor='topic' className='text-sm font-medium'>
                  Topic
                </Label>
                <Input id='topic' placeholder='Enter your content' required />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='keywords' className='text-sm font-medium'>
                  Keywords
                </Label>
                <Input id='keywords' placeholder='React, Javascript, Web Dev...'  />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='Instructions' className='text-sm font-medium'>
                  Instructions (optional)
                </Label>
                <Textarea id='instructions' placeholder='Tone, audience, length or other requirements'  rows={3} />
              </div>

              <button className='w-full gap-2' type='submit'>
                <Sparkle />
              </button>



            </form>
          </CardContent>
        </Card>
      </main>
    </div>


  )
}

export default GenerateContent