import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import Highlights from '../components/home/Highlights';
import CourseOverview from '../components/home/CourseOverview';
import FlyThroughVideo from '../components/home/FlyThroughVideo';
import ReviewsTeaser from '../components/home/ReviewsTeaser';

const SITE_URL = 'https://glenaladalediscgolf.com';

const HomePage: React.FC = () => (
  <>
    <Helmet>
      <title>Glenaladale Disc Golf | Premier Disc Golf Course in PEI</title>
      <meta name="description" content="Premier 18-hole wooded disc golf course in PEI, 20 minutes north of Charlottetown. Three layouts from 4,500 to 8,000 ft on the historic Glenaladale Estate." />
      <meta property="og:title" content="Glenaladale Disc Golf | Premier Disc Golf Course in PEI" />
      <meta property="og:description" content="Premier 18-hole wooded disc golf course in PEI, 20 minutes north of Charlottetown. Three layouts from 4,500 to 8,000 ft on the historic Glenaladale Estate." />
      <meta property="og:url" content={`${SITE_URL}/`} />
      <meta property="og:image" content={`${SITE_URL}/4-overhead.webp`} />
      <link rel="canonical" href={`${SITE_URL}/`} />
    </Helmet>
    <Hero />
    <Highlights />
    <CourseOverview />
    <FlyThroughVideo />
    <ReviewsTeaser />
  </>
);

export default HomePage;
