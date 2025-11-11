import CountUp from 'react-countup';
import { achivements } from '../../constants';
import SectionWrapper from '../shared/SectionWrapper';

export default function AchivementSection() {
  return (
    <section>
      <SectionWrapper>
        <div className={'space-y-16'}>
          <div
            className={
              'flex items-center justify-center gap-x-3 md:gap-x-5 lg:gap-x-10'
            }>
            <span className={'w-20 h-[2px] bg-blue-600'}></span>
            <h3 className={'text-3xl text-center font-semibold font-roboto'}>
              Trusted by <span className={'text-blue-600'}>Companies</span>{' '}
              Achievements
            </h3>
            <span className={'w-20 h-[2px] bg-blue-600'}></span>
          </div>

          <div
            className={
              'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-x-8'
            }>
            {achivements.map((achivement, idx) => (
              <div
                key={achivement.id}
                className={
                  'w-full h-full border border-dashed border-slate-300 rounded-md aspect-[26/9] lg:aspect-video relative grid content-center justify-items-center gap-y-3'
                }>
                <div
                  className={
                    'absolute -top-4 -left-4 p-2 bg-blue-100 rounded-full'
                  }>
                  <span className={'w-full h-full'}>
                    {<achivement.icon className='size-10 mx-auto' />}
                  </span>
                </div>

                <h4 className={'text-4xl font-bold'}>
                  <CountUp
                    start={0}
                    end={Number(achivement.score)}
                    duration={2.75}
                    // separator=' '
                    // decimals={4}
                    // decimal=','
                    // enableScrollSpy
                    // prefix=' '
                    // suffix=' left'
                    // onEnd={() => console.log('Ended! 👏')}
                    // onStart={() => console.log('Started! 💨')}
                  />
                  {/* {({ countUpRef, start }) => (
                      <div>
                        <span ref={countUpRef} />
                        <button onClick={start}>Start</button>
                      </div>
                    )} */}
                  {/* </CountUp> */}
                  {/* <span>{achivement.score}</span> */}
                  {achivements.length - 1 === idx ? '%' : 'k+'}
                </h4>
                <p className={'font-normal text-xl text-slate-400'}>
                  {achivement.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
