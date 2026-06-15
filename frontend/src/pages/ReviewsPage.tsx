import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../components/ui/PageHeader';

const SITE_URL = 'https://glenaladalediscgolf.com';
import ReviewCard from '../components/reviews/ReviewCard';
import reviews from '../data/reviews';

const ReviewsPage: React.FC = () => (
  <>
    <Helmet>
      <title>Player Reviews | Glenaladale Disc Golf</title>
      <meta name="description" content="Read what disc golfers say about Glenaladale — one of PEI's top-rated courses. Reviews sourced from UDisc." />
      <meta property="og:title" content="Player Reviews | Glenaladale Disc Golf" />
      <meta property="og:description" content="Read what disc golfers say about Glenaladale — one of PEI's top-rated courses. Reviews sourced from UDisc." />
      <meta property="og:url" content={`${SITE_URL}/reviews`} />
      <meta property="og:image" content={`${SITE_URL}/4-overhead.webp`} />
      <link rel="canonical" href={`${SITE_URL}/reviews`} />
    </Helmet>
    <PageHeader
      title="Player Reviews"
      subtitle="Reviews from UDisc, where disc golfers discover and rate courses around the world."
    />

    <div className="bg-green-50 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-serif text-brown-primary text-base leading-relaxed max-w-2xl mb-10">
          We love receiving feedback about the course. While these are all positive reviews, we also
          pay close attention to less positive ones, using them as a guide for what needs to be
          improved. If you'd like to read more or leave your own review, visit our{' '}
          <a
            href="https://udisc.com/courses/glenaladale-disc-golf-course-gl5b"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-primary underline hover:text-green-700 transition-colors"
          >
            UDisc page
          </a>
          .
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.user} review={review} expanded />
          ))}
        </div>
      </div>
    </div>
  </>
);

export default ReviewsPage;
