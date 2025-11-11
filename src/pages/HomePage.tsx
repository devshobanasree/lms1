import AboutUsSection from '../components/ui/AboutUsSection';
import AchivementSection from '../components/ui/AchivementSection';
import BlogsSection from '../components/ui/BlogsSection';
import CoursesCategorySection from '../components/ui/CoursesCategorySection';
import CoursesListSection from '../components/ui/CoursesListSection';
import FeaturesSection from '../components/ui/FeaturesSection';
import HeroSection from '../components/ui/HeroSection';
import HowItWorksSection from '../components/ui/HowItWorksSection';
import OurInstructorsSection from '../components/ui/OurInstructorsSection';
import OurStudentsReviewSection from '../components/ui/OurStudentsReviewSection';
import TrustedCompanySection from '../components/ui/TrustedCompanySection';

export default function HomePage() {
  return (
    <main className={'space-y-12'}>
      <HeroSection />
      <FeaturesSection />
      <AboutUsSection />
      <AchivementSection />
      <CoursesListSection />
      <CoursesCategorySection />
      <HowItWorksSection />
      <OurInstructorsSection />
      <OurStudentsReviewSection />
      <TrustedCompanySection />
      <BlogsSection />
    </main>
  );
}
