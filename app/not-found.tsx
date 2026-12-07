
// export default function NotFound() {
//   return (
//     <main
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         textAlign: "center",
//         padding: "20px",
//       }}
//     >
//       <h1>404 - Page Not Found</h1>
//       <p>
//         Sorry, the page you are looking for
//         does not exist.
//       </p>
//       <a href="/">Go to Homepage</a>
//     </main>
//   );
// }






'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function NotFound() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname.toLowerCase() === '/moneyfuture') {
      window.location.replace('/moneyfuture/isape/')
    }
  }, [pathname])

  if (pathname.toLowerCase() === '/moneyfuture') {
    return null
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <h1>404 - Page Not Found</h1>
      <p>
        Sorry, the page you are looking for
        does not exist.
      </p>
      <a href="/">Go to Homepage</a>
    </main>
  )
}
