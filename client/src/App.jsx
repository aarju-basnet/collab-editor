import React, { useRef, useMemo, useState, useEffect } from 'react'
import { Editor } from '@monaco-editor/react'
import { MonacoBinding } from 'y-monaco'
import * as Y from 'yjs'
import { SocketIOProvider } from 'y-socket.io'

const App = () => {

  const editorRef = useRef(null)
  const providerRef = useRef(null)

  const [username, setUsername] = useState(() => {
    return new URLSearchParams(window.location.search).get('username') || ''
  })

  const [user, setUser] = useState([])

  const ydoc = useMemo(() => new Y.Doc(), [])
  const yText = useMemo(() => ydoc.getText('monaco'), [ydoc])

  const handleMount = (editor) => {
    editorRef.current = editor

    if (!username) return

    const provider = new SocketIOProvider(
      'http://localhost:4000',
      'monaco',
      ydoc,
      { autoConnect: true }
    )

    providerRef.current = provider

    provider.awareness.setLocalStateField('user', { username })

    const updateUsers = () => {
      const states = Array.from(provider.awareness.getStates().values())

      setUser(
        states
          .map(state => state.user)
          .filter(user => user && user.username)
      )
    }

    provider.awareness.on('change', updateUsers)
    updateUsers()

    new MonacoBinding(
      yText,
      editor.getModel(),
      new Set([editor]),
      provider.awareness
    )
  }

  const handlejoin = (e) => {
    e.preventDefault()
    const name = e.target.username.value

    setUsername(name)
    window.history.pushState({}, '', `?username=${name}`)
  }

  useEffect(() => {
    if (!username) return

    const handleBeforeUnload = () => {
      if (providerRef.current) {
        providerRef.current.awareness.setLocalStateField('user', null)
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      if (providerRef.current) {
        providerRef.current.disconnect()
      }
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }

  }, [username])

  if (!username) {
    return (
      <main className='h-screen w-full bg-gray-950 flex justify-center items-center'>
        <form onSubmit={handlejoin} className='flex flex-col gap-4'>
          <input
            name='username'
            placeholder='Enter your name'
            className='p-2 rounded bg-gray-800 text-white'
          />
          <button className='p-2 bg-amber-50 rounded font-bold'>
            Submit
          </button>
        </form>
      </main>
    )
  }

  return (
    <main className='h-screen w-full flex'>
      <aside className='w-1/4 bg-amber-50'>
        <h2 className='text-2xl font-bold p-4 border-b border-gray-300'>
          Users
        </h2>
        <ul className='p-4'>
          {user.map((u, index) => (
            <li
              key={index}
              className='p-2 bg-gray-800 text-white rounded mb-2'
            >
              {u.username}
            </li>
          ))}
        </ul>
      </aside>

      <section className='w-3/4'>
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// some comment"
          theme="vs-dark"
          onMount={handleMount}
        />
      </section>
    </main>
  )
}

export default App