import Head from 'next/head'
import { useEffect } from 'react'
import '../styles/app.css'

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return
    // A new version waits in the background and takes over the next time the app is opened, never in the middle of a question.
    const start = () => navigator.serviceWorker.register('./sw.js').then(r => {
      if (r.waiting && navigator.serviceWorker.controller) { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); r.waiting.postMessage('go') }
    }).catch(() => {})
    start()
  }, [])
  return <><Head><title>ගණිත පියවර</title><meta name="viewport" content="width=device-width,initial-scale=1" /></Head><Component {...pageProps} /></>
}
