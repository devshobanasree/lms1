import { RefObject, useRef } from 'react';
import { HiChevronDoubleLeft, HiChevronDoubleRight } from 'react-icons/hi2';

// Import Swiper React components
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';

// Import Swiper modules
import { A11y, Autoplay, FreeMode } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/a11y';
import 'swiper/css/autoplay';
import 'swiper/css/free-mode';
import SectionHeading from '../shared/SectionHeading';
import SectionHeadingsWrapper from '../shared/SectionHeadingsWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';

export default function OurStudentsReviewSection() {
  const swiperRef: RefObject<SwiperRef> | null = useRef<SwiperRef | null>(null);

  function handlePrev() {
    if (swiperRef) {
      swiperRef?.current?.swiper.slidePrev();
    }
  }

  function handleNext() {
    if (swiperRef) {
      swiperRef?.current?.swiper.slideNext();
    }
  }

  return (
    <section>
      <SectionWrapper>
        <div className={'flex justify-between items-end'}>
          <SectionHeadingsWrapper center={false}>
            <SectionSubHeading>Our Courses List</SectionSubHeading>
            <SectionHeading>Most Popular Courses</SectionHeading>
          </SectionHeadingsWrapper>

          <div className={'inline-flex items-center gap-x-4'}>
            <button
              className={
                'bg-blue-900 p-4 rounded-full border border-blue-400 border-dashed'
              }
              onClick={handlePrev}>
              <span className={'sr-only'}>prev</span>
              <HiChevronDoubleLeft className={'fill-white size-6'} />
            </button>
            <button
              className={
                'bg-blue-900 p-4 rounded-full border border-slate-300 border-dashed'
              }
              onClick={handleNext}>
              <span className={'sr-only'}>next</span>
              <span>
                <HiChevronDoubleRight className={'fill-white size-6'} />
              </span>
            </button>
          </div>
        </div>

        <Swiper
          spaceBetween={50}
          slidesPerView={3}
          modules={[A11y, FreeMode, Autoplay]}
          grabCursor={true}
          edgeSwipeDetection={true}
          draggable={true}
          rewind={true}
          ref={swiperRef}
          autoplay={{
            delay: 2500,
            disableOnInteraction: true,
          }}
          // freeMode
          // onSlideChange={() => console.log('slide change')}
          // onSwiper={(swiper) => console.log(swiper)}
        >
          {Array.from({ length: 12 }).map((_, idx) => (
            <SwiperSlide
              key={idx}
              className={'aspect-square bg-gray-100 shadow-xl rounded-lg my-8'}>
              slide {idx + 1}
            </SwiperSlide>
          ))}
        </Swiper>
      </SectionWrapper>
    </section>
  );
}
