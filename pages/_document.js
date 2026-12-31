import { Head, Html, Main, NextScript } from 'next/document'
const base = process.env.BASE_PATH || ''

export default function Document() {
  return <Html lang="si"><Head>
    <meta name="description" content="10 සහ 11 ශ්‍රේණි සඳහා ගණිතය, පහසු සිට අමාරු දක්වා. සිග්නල් අඩු තැන්වලත් වැඩ කරයි." />
    <meta name="theme-color" content="#0b7a5b" />
    <link rel="manifest" href={base + '/manifest.webmanifest'} />
    <link rel="icon" href={base + '/icon-192.png'} />
    <link rel="apple-touch-icon" href={base + '/apple-icon.png'} />
    {/* catch the install offer even if it comes before the app has started */}
    <script dangerouslySetInnerHTML={{ __html: "addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.installAsk=e})" }} />
  </Head><body><Main /><NextScript /></body></Html>
}
