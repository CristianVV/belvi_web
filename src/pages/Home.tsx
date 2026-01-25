import React from 'react'
import { PageLayout } from '../components/layout'
import {
  Hero,
  BrandBar,
  WhyUs,
  HowWeBuild,
  ServicesOverview,
  Stats,
  Testimonials,
  FinalCTA,
} from '../components/sections'

export function Home() {
  return (
    <PageLayout>
      <Hero />
      <BrandBar />
      <WhyUs />
      <HowWeBuild />
      <ServicesOverview />
      <Stats />
      <Testimonials />
      <FinalCTA />
    </PageLayout>
  )
}
