import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import Navbar from '@/components/ui/Navbar'
import { Textarea } from '@/components/ui/textarea'
import { Button, Input } from '@base-ui/react'
import { FileText, Film, Icon, Play, Sparkle } from 'lucide-react'
import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const tools = [
  { title: "Blog Generator", icon: FileText, id: "BLOG" },
  { title: "YT DESCRIPTION", icon: Play, id: "YT_DESCRIPTION" },
  { title: "Social Captions", icon: Film, id: "SOCIAL_CAPTION" }
]

function GenerateContent({onLogout}) {
  const [searchParams] = useSearchParams()
  const [type, setType] = useState(searchParams.get("type") || "BLOG")
  const [topic, setTopic] = useState("")
  const[keywords, setKeywords] = useState("")
  const [instructions, setInstructions] = useState("")
  const [loading, setLoading] = useState(false)
  const handleGenerate = async (e) => {
    e.preventDefault()
    alert("Generating..")
  }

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
            <form className='space-y-5' onSubmit={handleGenerate}>
              <div className='space-y-2'>
                <Label htmlFor='topic' className='text-sm font-medium'>
                  Topic
                </Label>
                <Input id='topic' placeholder='Enter your content' 
                onChange={(e) =>setTopic(e.target.value)}
                value={topic}
                required />
              </div>

               <div className='space-y-2'>
                <Label htmlFor='keywords' className='text-sm font-medium'>
                  Keywords
                </Label>
                <Input id='keywords'
                onChange={(e) =>setKeywords(e.target.value)}
                value={keywords}
                placeholder='React, Javascript, Web Dev...'  />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='Instructions' className='text-sm font-medium'>
                  Instructions (optional)
                </Label>
                <Textarea id='instructions'
                 onChange={(e) =>setInstructions(e.target.value)}
                value={instructions}
                placeholder='Tone, audience, length or other requirements'  rows={3} />
              </div>

              <button className='w-full gap-2' type='submit' disabled= {loading || !topic.trim()}>
                <Sparkle size={16}/>
                {loading ? "Generating" : "Generate Content"}
              </button>



            </form>
          </CardContent>
        </Card>
      </main>
    </div>


  )
}

export default GenerateContent