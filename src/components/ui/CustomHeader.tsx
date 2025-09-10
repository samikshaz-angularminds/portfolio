import React from 'react'
import { Button } from './button'
import { cn } from '@/lib/utils'

const CustomHeader = ({className}:{className?:string}) => {
  return (
    <header className={
        cn(`  flex justify-between items-center px-10 py-3 bg-amber-200 dark:bg-amber-400 rounded-full`,className)
    }>
        <div>
            Sam
        </div>
        <Button className='rounded-full'>
            Contact Me
        </Button>
    </header>
  )
}

export default CustomHeader