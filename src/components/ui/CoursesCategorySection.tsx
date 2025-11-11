import { categories } from '../../constants';
import SectionHeading from '../shared/SectionHeading';
import SectionHeadingsWrapper from '../shared/SectionHeadingsWrapper';
import SectionSubHeading from '../shared/SectionSubHeading';
import SectionWrapper from '../shared/SectionWrapper';

export default function CoursesCategorySection() {
  return (
    <section>
      <SectionWrapper>
        <div className={'space-y-16'}>
          <SectionHeadingsWrapper center>
            <SectionSubHeading>Browse Categories</SectionSubHeading>
            <SectionHeading>Explore Our Course</SectionHeading>
          </SectionHeadingsWrapper>

          <div
            className={'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'}>
            {categories.map((category) => (
              <div
                key={category.id}
                className={
                  'ring-1 ring-slate-300 hover:ring-blue-600 rounded-lg aspect-square grid content-center gap-y-4 justify-items-center transition-all delay-150 duration-500 ease-in-out hover:cursor-pointer'
                }>
                <div className={'size-20 p-4 bg-slate-100 rounded-full'}>
                  <img
                    src={category.logo}
                    alt={category.title}
                    className='object-contain h-full w-full'
                  />
                </div>

                <h5 className={'text-2xl font-semibold font-roboto'}>
                  {category.title}
                </h5>
                <a href='#!' className={'text-lg hover:underline'}>
                  <span>{category.courses} Courses</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
