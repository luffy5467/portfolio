import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'
import App from './App.jsx'
import './styles.css'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Flip, useGSAP)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
