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

import { AiOutlineUser } from 'react-icons/ai';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { FaClock, FaNoteSticky } from 'react-icons/fa6';

import SectionHeading from '../shared/SectionHeading';
import SectionHeadingsWrapper from '../shared/SectionHeadingsWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';

export default function CoursesListSection() {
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

  const rating = 3.5;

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
              <div className={''}>
                <div className={'aspect-video'}>
                  <img
                    src='https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2019/05/2.jpg'
                    alt='title'
                    width={800}
                    height={580}
                    decoding='async'
                    className='object-cover h-full w-full rounded-t-lg'
                  />
                </div>
                <span
                  className={
                    'absolute top-4 left-4 bg-blue-600 text-white text-base font-roboto font-medium px-8 py-2 rounded-tl-md rounded-bl-3xl rounded-tr-3xl rounded-br-md'
                  }>
                  $270.00
                </span>

                <div className={'p-4 grid gap-y-4'}>
                  <div className={'inline-flex items-center gap-x-2'}>
                    {/* <span className={'inline-flex items-center gap-x-1'}>
                    {Array.from({ length: rating }).map((_, idx) => (
                      <HiStar key={idx} className={'fill-yellow-400'} />
                    ))}
                    {Array.from({ length: 5 - rating }).map((_, idx) => (
                      <HiStar key={idx} className={'fill-gray-300'} />
                    ))}
                  </span> */}
                    <span className={'inline-flex items-center gap-x-1'}>
                      {Array.from({ length: Math.floor(rating) }).map(
                        (_, idx) => (
                          <FaStar key={idx} className={'fill-yellow-400'} />
                        )
                      )}
                      {rating % 1 !== 0 && (
                        <FaStarHalfAlt className={'fill-yellow-400'} />
                      )}
                      {Array.from({ length: 5 - Math.ceil(rating) }).map(
                        (_, idx) => (
                          <FaStar key={idx} className={'fill-gray-300'} />
                        )
                      )}
                    </span>
                    <span>(2)</span>
                  </div>

                  <h4 className={'text-2xl font-semibold'}>
                    WordPress for Beginners &mdash; Master WordPress
                  </h4>

                  <div className={'inline-flex gap-x-2'}>
                    <div className={'inline-flex items-center gap-x-2'}>
                      <span>
                        <AiOutlineUser className={'fill-blue-600'} />
                      </span>
                      <span>3 Students</span>
                    </div>
                    <div className={'inline-flex items-center gap-x-2'}>
                      <span>
                        <FaNoteSticky className={'fill-blue-600'} />
                      </span>
                      <span>14 Lessons</span>
                    </div>
                    <div className={'inline-flex items-center gap-x-2'}>
                      <span>
                        <FaClock className={'fill-blue-600'} />
                      </span>
                      <span>18.20 Hours</span>
                    </div>
                  </div>
                  <hr />
                  <div className={'flex items-center justify-between'}>
                    <div className={'inline-flex items-center gap-x-2'}>
                      <img
                        src='https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/4.jpg'
                        alt='instructor'
                        width={50}
                        height={50}
                        className='object-cover size-16 rounded-full'
                      />
                      <span className={'text-base font-medium'}>
                        Ekram Hossain
                      </span>
                    </div>
                    <a
                      href='#!'
                      className={'text-base font-medium text-blue-600'}>
                      Data Science
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </SectionWrapper>
    </section>
  );
}
