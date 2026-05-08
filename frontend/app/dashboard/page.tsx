'use client';

import { CREATE_CHAT_MUTATION, GET_ALL_USER_CHAT } from '@/lib/graphql/mutations'
import { PlusIcon } from 'lucide-react'
import { client } from '@/lib/apolloClient';
import { jwtDecode } from 'jwt-decode';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface JwtPayload {
  sub: number;
  email: string;
}

interface Chat {
  id: number;
  title: string;
  userId: number;
}

const page = () => {
  const router = useRouter();
  const [chats, setChats] = useState<Chat[]>([]);
  const [loadingChats, setLoadingChats] = useState(false);

  useEffect(() => {
    async function fetchAllUserChats() {
      try {
        const authDataRaw = localStorage.getItem('username');
        if (!authDataRaw) return;

        const authData = JSON.parse(authDataRaw);

        const token = authData?.state.token;

        if (!token) return;

        const decoded = jwtDecode<JwtPayload>(token);
        const userId = decoded.sub; 
        if (!userId) return;

        setLoadingChats(true);

        const { data } = await client.query<{
          allChats: Chat[]
        }>({
          query: GET_ALL_USER_CHAT,
          variables: {
            userId
          },
          fetchPolicy: 'network-only'
        });

        setChats(data?.allChats ?? []);
      } catch (error) {
        console.error('Error fetching chats:', error);
      } finally {
        setLoadingChats(false);
      }
    }

    fetchAllUserChats();
  }, []);

  //To redirect to the newly created chat page after creating a new chat
  const handleClick = () => {

    const token = localStorage.getItem('username');

    if (!token) return ;

    async function createChat() {
      try {
        const response = await client.mutate<{
          createChat: {
            id: number;
            title: string;
            userId: number;
          };
        }>({
          mutation: CREATE_CHAT_MUTATION,
          variables: {
            data: {
              title: 'Untitled Chat',
            }
          }
        });
        
        const chatId = response.data?.createChat.id;
        console.log(chatId)

        router.push(`/chat/${chatId}`);
      } catch (error) {
        console.error('Error creating chat:', error);
      }
    }
    createChat();
  }

  console.log(chats)

  return (
    <>
      <div className='min-h-[calc(100dvh-68px)] px-2 py-6 container mx-auto'>
        <div className='flex flex-wrap justify-center gap-4'>


          {/* create chat card */}
          <div onClick={handleClick} className='p-4 border border-gray-600/40 rounded-xl w-65 h-50 text-white cursor-pointer'>
            <div className='h-full flex flex-col justify-center items-center'>
              <div className='bg-white/20 size-14 flex items-center justify-center p-1 rounded-full'>
                <PlusIcon size={20} />
              </div>
              <h4 className='text-2xl font-semibold'>Create Chat</h4>
            </div>
          </div>

          {loadingChats ? (
            <div className='text-white'>Loading chats...</div>
          ) : chats.length > 0 ? (
            chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => router.push(`/chat/${chat.id}`)}
                className='p-4 border border-gray-600/40 rounded-xl w-65 h-50 text-white cursor-pointer'
              >
                <div className='h-full flex flex-col justify-between'>
                  <div className='flex justify-between'>
                    <div className='text-5xl'>📒</div>
                  </div>
                  <div>
                    <h3 className='text-xl font-semibold'>{chat.title || 'Untitled Chat'}</h3>
                    <p className='text-sm text-gray-300'>Chat ID: {chat.id}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='text-gray-400'>No chats found for your account.</div>
          )}
        </div>
      </div>
    </>
  )
}

export default page