import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../HeaderV2';
import Footer from '../FooterArea';
import HeroSection from './Content';
import CompanyLogos from './Brands';
import CTASection from './Banner';
import ChallengesSection from './OurCategories';
import SolutionSection from './Section';
import HowItWorksSection from './HowItWorks';
import ApproachSection from '../Approach';
import FeaturesSection from './FrameComponentV2';
import TestimonialsSection from './Testimonials';
import PricingSection from './DefaultStatusIncludeCurrent';
import ComparisonSection from './ResAiNaukri';

const Homepage = () => {
  return (
    <>
      <Helmet>
        <title>ResAI Career Engineering Platform | ATS Resume Optimization & Career Roadmap</title>
        <meta name="description" content="Transform your career with ResAI's AI-powered platform. Get ATS-optimized resumes, skill gap analysis, and personalized career roadmaps for Indian professionals. Join 3200+ successful career switchers." />
        <meta property="og:title" content="ResAI Career Engineering Platform | ATS Resume Optimization & Career Roadmap" />
        <meta property="og:description" content="Transform your career with ResAI's AI-powered platform. Get ATS-optimized resumes, skill gap analysis, and personalized career roadmaps for Indian professionals. Join 3200+ successful career switchers." />
      </Helmet>

      <main className="w-full bg-white overflow-x-hidden">
        <Header />
        <HeroSection />
        <CompanyLogos />
        <CTASection />
        <ChallengesSection />
        <SolutionSection />
        <HowItWorksSection />
        <ApproachSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <ComparisonSection />
        <Footer />
      </main>
    </>
  );
};

export default Homepage;