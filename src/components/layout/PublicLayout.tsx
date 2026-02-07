'use client'

import { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { CustomCursor } from './CustomCursor'
import { ScrollProgress } from './ScrollProgress'
import { SmoothScroll } from './SmoothScroll'

interface PublicLayoutProps {
  children: ReactNode
}

export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <SmoothScroll>
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main className="min-h-screen pt-16 lg:pt-20">
        {children}
      </main>
      <Footer />
    </SmoothScroll>
  )
}
