import api from '@/api'
import { Button } from '@base-ui/react'
import { LogOut, Sparkle } from 'lucide-react'
import React from 'react'
import { replace, useNavigate } from 'react-router-dom'

function Navbar({setUser}) {
  const navigate = useNavigate()
  
  const handleLogout = async (req, res ) => {
    try {
      await api.get("/api/auth/logout")
     setUser(null)
     navigate("/", {replace: true})
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <header className='sticky top-0 z-50 w-full border-b bg-cyan-700/90 backdrop-blur-sm'>
        <nav className='mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-4'>
            <div
            onClick={() => navigate("/dashboard")}
            className='flex shrink-0 cursor-pointer items-center gap-2'>
            <div className='flex size-9 items-center justify-center rounded-lg bg-neutral-900 text-white'>
            <Sparkle className='size-5'/>
            </div>
            <span className='text-base font-bold tracking-tight sm:text-lg'>
                ContentAI
            </span>
            </div>

            <Button 
            onClick={handleLogout}
            size='sm' className='flex items-center gap-1.5 px-2 sm:gap-2 sm:px-3 bg-neutral-900 text-white hover:bg-neutral-800' >
            <LogOut className='size-4 shrink-0' />
            <span className='hidden sm:inline'>Logout</span>
            </Button>

        </nav>
    </header>
  )
}

export default Navbar