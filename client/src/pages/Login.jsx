import api from '@/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useState } from 'react'
import { Link, replace, useNavigate } from 'react-router-dom'

function Login({onLogin}) {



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
      const result = await api.post("/api/auth/login", { email, password})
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
    <div className='flex min-h-dvh items-center justify-center bg-cyan-900 p-4 text-neutral-950 sm:p-6'>
      <Card className='w-full max-w-md gap-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white py-0 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.18)] sm:rounded-3xl bg-cyan-700'>
        <CardHeader className='p-6 pb-5 sm:p-8 sm:pb-6'>
          <div className='flex items-start justify-between gap-3'>
            <div className='min-w-0'>
              <CardTitle className='text-2xl font-semibold text-neutral-950 sm:text-3xl'>
                Login to your account
              </CardTitle>

              <CardDescription className='mt-2 max-w-sm text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7 text-2xl text-amber-50'>
                Enter your name, email and password below to create account.
              </CardDescription>
            </div>

            <Link to={"/register"} className='shrink-0 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950 hover:underline sm:text-base'>
              Create New Account
            </Link>

          </div>
        </CardHeader>

        <CardContent className='px-6 pb-6 sm:px-8 sm:pb-8'>
          <form onSubmit={handleSubmit} className='space-y-5'>
            {/* <div className='space-y-2'>
              <Label htmlFor='name' className='text-sm font-medium text-neutral-700 sm:text-base'>
                Name
              </Label>
              <Input
                id='name'
                placeholder='Your name'
                required
                onChange = {(e) => setName(e.target.value)}
                value={name}
                className='h-12 rounded-lg border border-neutral-300 bg-white px-4 text-sm text-neutral-950 placeholder:text-neutral-400 transition-colors focus-visible:border-neutral-900 focus-visible:ring-neutral-900/10 sm:h-14 sm:text-base'
              />
            </div> */}


            <div className='space-y-2'>
              <Label htmlFor='email' className='text-sm font-medium text-neutral-700 sm:text-base'>
                Email
              </Label>
              <Input
                id='email'
                placeholder='Your email'
                onChange = {(e) => setEmail(e.target.value)}
                value={email}
                required
                className='h-12 rounded-lg border border-neutral-300 bg-blue-200 px-4 text-sm text-neutral-950 placeholder:text-neutral-400 transition-colors focus-visible:border-neutral-900 focus-visible:ring-neutral-900/10 sm:h-14 sm:text-base'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='password' className='text-sm font-medium text-neutral-700 sm:text-base'>
                Password
              </Label>
              <Input
                id='password'
                type='password'
                placeholder='Your Password'
                onChange = {(e) => setPassword(e.target.value)}
                value={password}
                required
                className='h-12 rounded-lg border border-neutral-300 bg-blue-200 px-4 text-sm text-neutral-950 placeholder:text-neutral-400 transition-colors focus-visible:border-neutral-900 focus-visible:ring-neutral-900/10 sm:h-14 sm:text-base'
              />
            </div>

            <div className='border-t border-neutral-200 pt-5'>
              {
                error &&(
                  <p className='text-sm text-neutral-700' role='alert'> {error} </p>
                )
              }
              <Button type='submit' className='h-12 w-full rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 active:translate-y-0 sm:h-14 sm:text-base'>
                { loading? "Signing in..." : "Login "}
              </Button>

            </div>

          </form>

        </CardContent>
      </Card>

    </div>
  )
}

export default Login 