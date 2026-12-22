import { ADVANTAGES } from '../data/siteData';

export function WhyChooseSection() {
  return (
    <section id="why-us" className="bg-white text-[#252525] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-3">
            Our Approach
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363] mb-4"
          >
            More Than Marketing — We Build Business Relationships.
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.72] text-[#525C68]">
            Every hotel, restaurant, resort, and lifestyle business has unique
            goals and audiences. We focus on customized promotional solutions
            that bring genuine value to both business partners and customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {ADVANTAGES.map((item) => (
            <div
              key={item.number}
              className="pt-6 border-t border-[#DFDCD4]"
            >
              <span className="font-display text-2xl font-medium text-[#AB6034] block mb-3">
                {item.number}
              </span>
              <h3 className="font-display text-xl font-medium text-[#8D2363] mb-2.5">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#525C68]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
