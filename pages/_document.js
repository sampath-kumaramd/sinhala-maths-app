import { Head, Html, Main, NextScript } from 'next/document'
const base = process.env.BASE_PATH || ''

export default function Document() {
  return <Html lang="si"><Head>
    <meta name="description" content="10 සහ 11 ශ්‍රේණි සඳහා ගණිතය, පහසු සිට අමාරු දක්වා. සිග්නල් අඩු තැන්වලත් වැඩ කරයි." />
    <meta name="theme-color" content="#0b7a5b" />
    <link rel="icon" type="image/svg+xml" href={base + '/icon.svg'} />
    <link rel="icon" type="image/png" sizes="192x192" href={base + '/icon-192.png'} />
    <link rel="apple-touch-icon" href={base + '/icon-192.png'} />
    {/* a returning student should not see the name form flash before their lessons */}
    <script dangerouslySetInnerHTML={{ __html: "try{if(/\"grade\":1/.test(localStorage.getItem('ganitha-piyawara-2')))document.documentElement.className='back'}catch(e){}" }} />
  </Head><body><Main /><NextScript /></body></Html>
}
