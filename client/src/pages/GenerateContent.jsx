import api from '@/api'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import Navbar from '@/components/ui/Navbar'
import { Textarea } from '@/components/ui/textarea'
import { Button, Input } from '@base-ui/react'
import { Check, Copy, FileText, Film, Icon, Play, Sparkle } from 'lucide-react'
import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const tools = [
  { title: "Blog Generator", icon: FileText, id: "BLOG" },
  { title: "YT DESCRIPTION", icon: Play, id: "YOUTUBE_DESCRIPTION" },
  { title: "Social Captions", icon: Film, id: "SOCIAL_CAPTION" }
]

function GenerateContent({onLogout}) {
  const [searchParams] = useSearchParams()
  const [type, setType] = useState(searchParams.get("type") || "BLOG")
  const [topic, setTopic] = useState("")
  const[keywords, setKeywords] = useState("")
  const [instructions, setInstructions] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [generatedContent, setGeneratedContent] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async (e) => {
    e.preventDefault()
    if(!topic.trim()) return
    setLoading(true)
    setError("")
    setGeneratedContent(null)
    try {
      const result = await api.post("/api/content/generate", {topic: topic.trim(), 
        type, 
        keywords: keywords.trim(),
        instructions: instructions.trim()})

        setGeneratedContent(result.data.content)
        setLoading(false)
        
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || "content generate error")
      setLoading(false)
    }
  }

  const copyContent = async () => {
    if(!generatedContent) return
    await navigator.clipboard.writeText(generatedContent)
    setCopied(true)

    setTimeout(() => setCopied(false), 2000)
    setCopied(false)
  }

  return (
    <div className='min-h-screen bg-cyan-100'>
      <Navbar setUser={onLogout} />

      <main className='mx-auto max-w-3xl space-y-6 p-4 py-8 sm:p-6'>
        <div className='flex flex-wrap gap-2'>
          {tools.map(({ title, id, icon: Icon }) => (
            <Button key={id} type='button' variant={type === id ? "default" : "outline"} onClick={() => setType(id)}
              className='gap-2 border-neutral-300 bg-neutral-900 text-white hover:bg-neutral-800 p-3'>
            
              <Icon size={16}  className='flex'/>
              {title}
            </Button>
          ))}
        </div>

        <Card>
          <CardContent>
            <form className='space-y-5' onSubmit={handleGenerate}>
              <div className='space-y-2'>
                <Label htmlFor='topic' className='text-sm font-medium flex items-center gap-1 bg-accent p-2 rounded-md'>
                  Topic
                </Label>
                <Input id='topic' 
                className='bg-white text-neutral-950 flex flex-1 items-center gap-2 rounded-md border border-neutral-300 px-4 py-3 text-sm placeholder:text-neutral-400 focus-visible:border-neutral-900 focus-visible:ring-neutral-900/10 sm:text-base'
                placeholder='Enter your content' 
                onChange={(e) =>setTopic(e.target.value)}
                value={topic}
                required />
              </div>

               <div className='space-y-2'>
                <Label htmlFor='keywords' className='text-sm font-medium flex items-center gap-1 bg-accent p-2 rounded-md'>
                  Keywords
                </Label>
                <Input id='keywords'
                onChange={(e) =>setKeywords(e.target.value)}
                className='bg-white text-neutral-950 flex flex-1 items-center gap-2 rounded-md border border-neutral-300 px-4 py-3 text-sm placeholder:text-neutral-400 focus-visible:border-neutral-900 focus-visible:ring-neutral-900/10 sm:text-base'  
                value={keywords}
                placeholder='React, Javascript, Web Dev...'  />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='Instructions' className='text-sm font-medium flex items-center gap-1 bg-accent p-2 rounded-md'>
                  Instructions (optional)
                </Label>
                <Textarea id='instructions'
                 onChange={(e) =>setInstructions(e.target.value)}
                value={instructions}
                className='bg-white text-neutral-950 flex flex-1 items-center gap-2 rounded-md border border-neutral-300 px-4 py-3 text-sm placeholder:text-neutral-400 focus-visible:border-neutral-900 focus-visible:ring-neutral-900/10 sm:text-base'
                placeholder='Tone, audience, length or other requirements'  rows={3} />
              </div>

              {error && (
                <p className='text-sm text-destructive'>
                  {error}
                </p>
              )
                
              }

              <Button className='w-full gap-2 bg-neutral-900 text-white hover:bg-neutral-800 flex items-center justify-center p-3' type='submit' disabled= {loading || !topic.trim()}>
                <Sparkle size={16}/>
                {loading ? "Generating" : "Generate Content"}
              </Button>



            </form>
          </CardContent>
        </Card>



        {generatedContent && (
        
          <Card>
          <CardContent className='space-y-4 p-5 sm:p-6'>
          <div className='flex items-center justify-between gap-3'>
          <h1 className='font-semibold'>
          Generated Content
          </h1>
          <Button onClick={copyContent} size='sm' variant='outline' className='gap-2'>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied? "copied" : "copy"}

          </Button>
          </div>


          <div className='whitespace-pre-wrap break-words text-sm leading-7 bg-neutral-100 p-4 rounded-md text-neutral-800'>
            {generatedContent}
          </div>
          </CardContent>
          </Card>

        )}
      </main>
    </div>


  )
}

export default GenerateContent