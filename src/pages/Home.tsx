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

export default function Home() {
  usePageMeta('home');
  const [selected, setSelected] = useState(0); // shared between carousel and sticky product story
  return (
    <>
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
