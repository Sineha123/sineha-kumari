import { useState, useCallback, useRef } from 'react'
import { LayoutGroup } from 'framer-motion'
import LenisProvider from './LenisProvider'
import BentoLayout from './BentoLayout'
import LightPillar from './components/LightPillar'
import ExpandedView from './components/ExpandedView'
import type { SectionMeta } from './components/ExpandedView'
import './index.css'

function App() {
  const [expandedSection, setExpandedSection] = useState<SectionMeta | null>(null)
  const [expandedRect, setExpandedRect] = useState<DOMRect | null>(null)
  const [showOverlay, setShowOverlay] = useState(false)
  const [backgroundAlive, setBackgroundAlive] = useState(true)
  const scrollPosRef = useRef(0)

  const handleBoxClick = useCallback((section: SectionMeta, rect: DOMRect) => {
    scrollPosRef.current = window.scrollY

    const sectionWithContent: SectionMeta = {
      ...section,
      children: (
        <div className="space-y-8">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-medium text-white/90 mb-6">{section.label}</h3>
            <p className="text-white/60 text-lg leading-relaxed">Content coming soon. This section will be populated with detailed information.</p>
          </div>
        </div>
      ),
    }

    setExpandedSection(sectionWithContent)
    setExpandedRect(rect)
    setShowOverlay(true)
  }, [])

  const handleExpandComplete = useCallback(() => {
    setBackgroundAlive(false)
  }, [])

  const handleClose = useCallback(() => {
    setBackgroundAlive(true)
    setTimeout(() => {
      window.scrollTo(0, scrollPosRef.current)
    }, 50)
  }, [])

  const handleCloseComplete = useCallback(() => {
    setShowOverlay(false)
    setExpandedSection(null)
    setExpandedRect(null)
  }, [])

  return (
    <LayoutGroup>
      {/* LightPillar background */}
      {backgroundAlive && (
        <div className="fixed inset-0 z-[-1] pointer-events-none w-screen h-screen">
          <LightPillar
            topColor="#5227FF"
            bottomColor="#FF9FFC"
            intensity={0.5}
            rotationSpeed={0.6}
            glowAmount={0.003}
            pillarWidth={6.9}
            pillarHeight={0.7}
            noiseIntensity={0.4}
            pillarRotation={64}
            interactive={false}
            mixBlendMode="screen"
            quality="medium"
          />
        </div>
      )}
      
      {/* Bento grid */}
      {backgroundAlive && (
        <div className="relative z-10">
          <LenisProvider>
            <BentoLayout onBoxClick={handleBoxClick} />
          </LenisProvider>
        </div>
      )}

      {/* Expanded view */}
      {showOverlay && expandedSection && expandedRect && (
        <ExpandedView
          section={expandedSection}
          originRect={expandedRect}
          borderRadius={44}
          onClose={handleClose}
          onExpandComplete={handleExpandComplete}
          onCloseComplete={handleCloseComplete}
        />
      )}
    </LayoutGroup>
  )
}

export default App
