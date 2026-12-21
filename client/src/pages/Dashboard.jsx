import api from '@/api'
import { Card, CardContent } from '@/components/ui/card'
import Navbar from '@/components/ui/Navbar'
import { Button } from '@base-ui/react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, FileText, Film, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const tools = [
  { title: "Blog Generator", icon: FileText, type: "BLOG" },
  { title: "YT DESCRIPTION", icon: Play, type: "YOUTUBE_DESCRIPTION" },
  { title: "Social Captions", icon: Film, type: "SOCIAL_CAPTION" }
]

function Dashboard({ onLogout }) {

   const [contents, setContents] = useState([])
   const [page, setPage] = useState(1)
   const [totalPages, setTotalPages] = useState(0)
   const [totalContents, setTotalContents] = useState(0)
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState("")
   const [copied, setCopied] = useState(null)
  
   useEffect(() => {
    let cancelled = false

    const fetchContent = async () => {
      try {
         setLoading(true)
         setError("")
         const result = await api.get("/api/content/my-content", {
           params: { page },
         })

         if (!cancelled) {
           setContents(result.data.contents)
           setTotalContents(result.data.totalContents)
           setTotalPages(result.data.totalPages)
         }
      } catch (error) {
        console.log(error);
        if (!cancelled) {
          setError(error.response?.data?.message || "failed to load contents")
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchContent()

    return () => {
      cancelled = true
    }
   }, [page])


   const copyContent = async (item) => {
    try {
      await navigator.clipboard.writeText(item.content)
      setCopied(item.id)
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      console.log(error);
      
    }
   }

  return (
    <div className='min-h-screen bg-cyan-100'>
      <Navbar setUser={onLogout} />
      <main className='mx-auto w-full max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8'>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {tools.map(({ title, icon: Icon, type }) => (
            <Link key={title} to={`/generate?type=${type}`}>
              <Card className="group bg-neutral-900 text-white hover:border-neutral-700">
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


        <section className='space-y-4'>
            <div className='flex items-center justify-between'>
              <h1 className='text-xl font-semibold'>
                <span className='text-sm text-neutral-500'>
                  {totalContents} contents
                </span>
              </h1>

            </div>

            {
              loading ? (
                <p className='py-8 text-center'>
                  Loading Content......
                </p>
              )
              : error ? (
                <p className='py-8 text-center'>
                  {error}
                </p>
              ) : contents.length ==0 ? (
                <Card>
                    <CardContent className='flex flex-col iems-center py-12'>
                      <FileText className='mb-3 size-8'/>
                        <span className='font-medium '>
                          No content Generated
                        </span>
                      
                    </CardContent>
                </Card>
              ): (
                <>
                  <div className='space-y-3'>
                  {contents.map((item) => (
                    <Card key={item.id}>
                        <CardContent className='flex items-center justify-between gap-4 p-4'>
                          <div className='min-w-0'>
                          <h2 className='break-words font-medium'>
                            {item.title}
                          </h2>
                          <p className='mt-1 text-xs text-neutral-500'>
                        {item.type}.{""} {new Date(item.createdAt).toLocaleDateString("en-In")}
                          </p>
                          </div>

                          <Button size='sm' variant='outline' onClick={() => copyContent(item)}>
                          {copied === item.id ? (<Check size={16} />) : (<Copy size={16} />)}
                          <span className='ml-2'>
                          {
                            copied === item.id ? "copied" :"copy"
                          }
                          </span>
                          </Button>

                        </CardContent>
                    </Card>
                  ))}
                  </div>

                  {totalPages >1 && (
                    <div className='flex items-center justify-between border-t pt-4'>
                        <p className='text-sm text-neutral-500'>
                          Page {page} of {totalPages}
                        </p>
                        <div className='flex gap-2'>
                        <Button
                          variant='outline'
                          disabled={page <= 1 || loading}
                          onClick={() => setPage((currentPage) => currentPage - 1)}
                        >
                          <ChevronLeft />
                        </Button>
                        <Button
                          variant='outline'
                          disabled={page >= totalPages || loading}
                          onClick={() => setPage((currentPage) => currentPage + 1)}
                        >
                          <ChevronRight />
                        </Button>
                        </div>
                    </div>
                  )}
                 </>
              )
            }
        </section>
      </main>
    </div>
  )
}

export default Dashboard 