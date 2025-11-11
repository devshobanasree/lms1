import { AiOutlineUser } from 'react-icons/ai';
import { LiaStickyNoteSolid } from 'react-icons/lia';

import { PlayIcon } from '../../assets/icons';
import SectionHeading from '../shared/SectionHeading';
import SectionHeadingsWrapper from '../shared/SectionHeadingsWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';

export default function OurInstructorsSection() {
  return (
    <section>
      <SectionWrapper>
        <div className={'space-y-16'}>
          <div className={'flex items-end justify-between w-full'}>
            <SectionHeadingsWrapper center={false}>
              <SectionSubHeading>Talented Instructors</SectionSubHeading>
              <SectionHeading>Our Expert Instructors</SectionHeading>
            </SectionHeadingsWrapper>

            <div>
              <button
                className={
                  'px-8 py-4 bg-blue-600 text-white text-sm font-semibold font-roboto rounded-full'
                }>
                View All
              </button>
            </div>
          </div>

          <div
            className={'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'}>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className={
                  'aspect-square h-full w-full grid bg-white shadow-lg rounded-md'
                }>
                <div className={''}>
                  <img
                    src='https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/06/suitable-it-icon-scaled.jpg'
                    alt='instructor'
                    width={100}
                    height={100}
                    className='object-cover w-full h-full rounded-full'
                  />
                </div>

                <div className={'py-4'}>
                  <h4
                    className={
                      'text-2xl text-center font-semibold font-roboto'
                    }>
                    Josh Spoulding
                  </h4>
                  <p
                    className={
                      'text-blue-600 text-center text-lg font-normal font-roboto'
                    }>
                    Web Designer
                  </p>
                </div>

                <hr />

                <div className={'flex items-center justify-between p-4'}>
                  <div className={'inline-flex items-center gap-x-2'}>
                    <span>
                      <AiOutlineUser />
                    </span>
                    <span>0 Students</span>
                  </div>

                  <div className={'inline-flex items-center gap-x-2'}>
                    <span>
                      <LiaStickyNoteSolid />
                    </span>
                    <span>0 Courses</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={'p-8 lg:-16'}>
            <div className={'relative grid justify-items-center'}>
              <div className={'aspect-[2/1] lg:aspect-[16/9]'}>
                <img
                  src='https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/video.png'
                  alt='video-cover'
                  width={500}
                  height={500}
                  decoding='async'
                  className='object-contain w-full h-full'
                />
              </div>
              <div className={'absolute top-0 left-0 w-full h-full'}>
                <a
                  href='#!'
                  className={
                    'w-full h-full grid justify-items-center items-center'
                  }>
                  <span className={'sr-only'}>play-icon</span>
                  <span className={''}>
                    <PlayIcon className={'size-10 md:size-16 lg:size-24'} />
                  </span>
                </a>
              </div>
              <div>
                <img
                  src='https://getmasum.com/themes-wp/edumoon/wp-content/themes/edumoon/assets/img/shapes/video.svg'
                  alt='video-cover'
                  width={951}
                  height={522}
                  decoding='async'
                  className='object-contain absolute top-12 left-12 w-full h-full -z-10'
                />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
