import api from '@/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register({onLogin}) {


  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const result = await api.post("/api/auth/signup", {name, email, password})
      onLogin(result.data.user)
      navigate("/dashboard", {replace: true})
      setLoading(false)
    } catch (error) {
     console.log(error);
      setError(error.response?.data?.message || "Login failed. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className='flex min-h-dvh items-center justify-center bg-[#e9edf2] p-4 text-slate-950 sm:p-6'>
      <Card className='w-full max-w-md gap-0 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 py-0 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.55)] sm:rounded-3xl'>
        <CardHeader className='p-6 pb-5 sm:p-8 sm:pb-6'>
          <div className='flex items-start justify-between gap-3'>
            <div className='min-w-0'>
              <CardTitle className='text-2xl font-semibold text-white sm:text-3xl'>
                Create New account
              </CardTitle>

              <CardDescription className='mt-2 max-w-sm text-sm leading-6 text-slate-300 sm:text-base sm:leading-7'>
                Enter your name, email and password below to create account.
              </CardDescription>
            </div>

            <Link to={"/login"} className='shrink-0 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200 hover:underline sm:text-base'>
              Sign In
            </Link>

          </div>
        </CardHeader>

        <CardContent className='px-6 pb-6 sm:px-8 sm:pb-8'>
          <form onSubmit={handleSubmit} className='space-y-5'>
            <div className='space-y-2'>
              <Label htmlFor='name' className='text-sm font-medium text-slate-200 sm:text-base'>
                Name
              </Label>
              <Input
                id='name'
                placeholder='Your name'
                required
                onChange = {(e) => setName(e.target.value)}
                value={name}
                className='h-12 rounded-lg border border-slate-700 bg-slate-950/70 px-4 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-emerald-400 focus-visible:ring-emerald-400/20 sm:h-14 sm:text-base'
              />
            </div>


            <div className='space-y-2'>
              <Label htmlFor='email' className='text-sm font-medium text-slate-200 sm:text-base'>
                Email
              </Label>
              <Input
                id='email'
                placeholder='Your email'
                onChange = {(e) => setEmail(e.target.value)}
                value={email}
                required
                className='h-12 rounded-lg border border-slate-700 bg-slate-950/70 px-4 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-emerald-400 focus-visible:ring-emerald-400/20 sm:h-14 sm:text-base'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='password' className='text-sm font-medium text-slate-200 sm:text-base'>
                Password
              </Label>
              <Input
                id='password'
                type='password'
                placeholder='Your Password'
                onChange = {(e) => setPassword(e.target.value)}
                value={password}
                required
                className='h-12 rounded-lg border border-slate-700 bg-slate-950/70 px-4 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-emerald-400 focus-visible:ring-emerald-400/20 sm:h-14 sm:text-base'
              />
            </div>

            <div className='border-t border-slate-700 pt-5'>
              {
                error &&(
                  <p className='text-sm text-red-400' role='alert'> {error} </p>
                )
              }
              <Button type='submit' className='h-12 w-full rounded-lg bg-emerald-400 text-slate-950 hover:bg-emerald-300 active:translate-y-0 sm:h-14 sm:text-base'>
                { loading? "Creating..." : "Register Now"}
              </Button>

            </div>

          </form>

        </CardContent>
      </Card>

    </div>
  )
}

export default Register 