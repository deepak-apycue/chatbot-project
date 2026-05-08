'use client'

import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react';

// let emojis = [📒,🎥,🧳]

const Card = () => {
  return (
    <div className='p-4 border border-gray-600/40 rounded-xl w-65 h-50 text-white cursor-pointer'>
      <div className='flex flex-col justify-between h-full'>
        <div className='flex justify-between'>
          <div className='text-5xl'>📒</div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='outline' className='border-none rounded-full p-2 size-10' >
                <EllipsisVertical className='size-5' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-30 border-gray-700' align='start'>
              <DropdownMenuItem className='gap-2'>
                <Trash2 className='text-white' />
                Delete
              </DropdownMenuItem>
              <DropdownMenuItem className='gap-2'>
                <Pencil className='text-white' />
                Edit
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div>
          <h3>Untitled Chat</h3>
          <div className='text-base flex items-center gap-2'>
            Date 
            <span className='size-0.5 bg-white rounded-full'></span>
            0 Source
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card;  