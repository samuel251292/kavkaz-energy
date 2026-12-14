import { useState } from 'react';
import { Hero } from '../sections/home/Hero';
import { Manifesto } from '../sections/home/Manifesto';
import { Collection } from '../sections/home/Collection';
import { ProductExperience } from '../sections/home/ProductExperience';
import { HeritageSection } from '../sections/home/Heritage';
import { PerformanceSection } from '../sections/home/Performance';
import { Featured } from '../sections/home/Featured';
import { BrandFilm } from '../sections/home/BrandFilm';
import { Partners } from '../sections/home/Partners';
import { NewsletterSection } from '../sections/home/Newsletter';
import { usePageMeta } from '../lib/seo';
import { SectionNav, type SectionNavItem } from '../components/SectionNav';

const SECTIONS: SectionNavItem[] = [
  { target: 'hero-title', label: 'hero' },
  { target: 'manifesto-title', label: 'manifesto' },
  { target: 'collection-title', label: 'collection' },
  { target: 'exp-title', label: 'experience' },
  { target: 'heritage-title', label: 'heritage' },
  { target: 'perf-title', label: 'performance' },
  { target: 'featured-title', label: 'featured' },
  { target: 'film-title', label: 'film' },
  { target: 'partners-title', label: 'partners' },
  { target: 'nl-title', label: 'newsletter' },
];

export default function Home() {
  usePageMeta('home');
  const [selected, setSelected] = useState(0); // shared between carousel and sticky product story
  return (
    <>
      <SectionNav items={SECTIONS} />
      <Hero />
      <Manifesto />
      <Collection index={selected} onChange={setSelected} />
      <ProductExperience index={selected} />
      <HeritageSection />
      <PerformanceSection />
      <Featured />
      <BrandFilm />
      <Partners />
      <NewsletterSection />
    </>
  );
}
