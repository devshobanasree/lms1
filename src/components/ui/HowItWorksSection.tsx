import { Fragment } from 'react';
import { WorkingArrowShape } from '../../assets/icons';
import { works } from '../../constants';
import SectionHeading from '../shared/SectionHeading';
import SectionHeadingsWrapper from '../shared/SectionHeadingsWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';

export default function HowItWorksSection() {
  return (
    <section className='aspect-square lg:aspect-[20/9] xl:aspect-[22/9] relative'>
      <SectionBackgroundCover />

      <ImageOverLay />

      <div
        className={
          'grid items-center justify-items-center w-full h-full absolute z-10'
        }>
        <SectionWrapper>
          <div className={'space-y-8'}>
            <SectionHeadingsWrapper center>
              <SectionSubHeading>Working Process</SectionSubHeading>
              <SectionHeading>How Does It Work</SectionHeading>
            </SectionHeadingsWrapper>

            <div
              className={
                'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 items-center justify-items-center'
              }>
              {works.map((work, idx) => (
                <Fragment key={work.id}>
                  <div
                    className={
                      'aspect-[6/1] w-full h-full grid content-center justify-items-center gap-y-8 p-4'
                    }>
                    <div
                      className={
                        'bg-blue-700 rounded-md border border-white p-4 rotate-45'
                      }>
                      <work.icon className={'size-12 -rotate-45'} />
                    </div>

                    <div
                      className={'text-center inline-grid gap-y-2 text-white'}>
                      <h4 className={'text-xl font-semibold font-roboto'}>
                        {work.title}
                      </h4>
                      <p className={'text-sm'}>{work.description}</p>
                    </div>
                  </div>
                  {idx === 0 || idx === 1 ? (
                    <div className={'justify-self-center hidden xl:block'}>
                      <WorkingArrowShape />
                    </div>
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}

function SectionBackgroundCover() {
  return (
    <div className={'w-full h-full absolute'}>
      <img
        src='https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/working.jpg'
        alt='how-it-works'
        decoding='async'
        className='object-cover absolute w-full h-full'
      />
    </div>
  );
}

function ImageOverLay() {
  return (
    <div
      className={
        'absolute top-0 left-0 bg-blue-700/90 opacity-45 w-full h-full'
      }
    />
  );
}
