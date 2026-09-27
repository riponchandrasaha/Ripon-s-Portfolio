import { useEffect } from 'react'
import '../src/index.css'
import 'react-toastify/dist/ReactToastify.css'

export default function App({ Component, pageProps }) {
  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    const cursorDot = document.createElement('div')
    const cursorRing = document.createElement('div')

    cursorDot.className = 'custom-cursor custom-cursor-dot'
    cursorRing.className = 'custom-cursor custom-cursor-ring'

    document.body.appendChild(cursorDot)
    document.body.appendChild(cursorRing)

    const moveCursor = (event) => {
      const { clientX, clientY } = event
      cursorDot.style.left = `${clientX}px`
      cursorDot.style.top = `${clientY}px`
      cursorRing.style.left = `${clientX}px`
      cursorRing.style.top = `${clientY}px`
      cursorDot.style.opacity = '1'
      cursorRing.style.opacity = cursorRing.classList.contains('cursor-hover') ? '1' : '0.8'
    }

    const activateCursor = () => {
      cursorRing.classList.add('cursor-hover')
      cursorDot.style.opacity = '0'
      cursorRing.style.opacity = '1'
    }
    const deactivateCursor = () => {
      cursorRing.classList.remove('cursor-hover')
      cursorDot.style.opacity = '1'
      cursorRing.style.opacity = '0.8'
    }

    const hideCursor = () => {
      cursorDot.style.opacity = '0'
      cursorRing.style.opacity = '0'
    }

    const showCursor = () => {
      cursorDot.style.opacity = '1'
      cursorRing.style.opacity = '0.8'
    }

    document.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseleave', hideCursor)
    document.addEventListener('mouseenter', showCursor)

    const interactiveElements = document.querySelectorAll(
      'a, button, input, textarea, select, [role="button"], .cursor-pointer'
    )

    interactiveElements.forEach((element) => {
      element.addEventListener('mouseenter', activateCursor)
      element.addEventListener('mouseleave', deactivateCursor)
    })

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', hideCursor)
      document.removeEventListener('mouseenter', showCursor)
      interactiveElements.forEach((element) => {
        element.removeEventListener('mouseenter', activateCursor)
        element.removeEventListener('mouseleave', deactivateCursor)
      })
      document.body.removeChild(cursorDot)
      document.body.removeChild(cursorRing)
    }
  }, [])

  return <Component {...pageProps} />
}
