import React from 'react'
import { Section } from '../ui/Section'
import { BRANDS } from '../../lib/constants'

export function BrandBar() {
  return (
    <Section padding="md" className="bg-belvi-dark border-y border-white/5">
      <div className="overflow-hidden">
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-20 grayscale">
          {BRANDS.map((brand) => (
            <span
              key={brand}
              className="text-xl font-bold tracking-[0.3em] text-white whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
