// Offers to put the app on the phone. Android gives a real install button; iPhones need two taps by hand.
import { useEffect, useState } from 'react'

export default function Install() {
  const [ask, setAsk] = useState(null), [ios, setIos] = useState(false)
  useEffect(() => {
    if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return
    setIos(/iPhone|iPad|iPod/.test(navigator.userAgent)); setAsk(window.installAsk || null)
    const got = e => { e.preventDefault(); window.installAsk = e; setAsk(e) }, gone = () => { window.installAsk = null; setAsk(null) }
    addEventListener('beforeinstallprompt', got); addEventListener('appinstalled', gone)
    return () => { removeEventListener('beforeinstallprompt', got); removeEventListener('appinstalled', gone) }
  }, [])
  if (ask) return <button className="sec" onClick={async () => { ask.prompt(); await ask.userChoice; window.installAsk = null; setAsk(null) }}>යෙදුම දුරකථනයට දාගන්න</button>
  return ios ? <p className="note">යෙදුම දුරකථනයට දාගන්න: Safari හි Share බොත්තම ඔබා, “Add to Home Screen” තෝරන්න.</p> : null
}
