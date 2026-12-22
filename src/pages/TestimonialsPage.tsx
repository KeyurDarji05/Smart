import { CtaBand } from '../components/CtaBand';
import { PageHeader } from '../components/PageHeader';
import { MEDIA, TESTIMONIALS } from '../data/siteData';

export function TestimonialsPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Testimonials"
        eyebrow="Member Community"
        title="Real Experiences. Trusted Relationships."
        description="Meet the members participating in Smart Deal Dekho’s hospitality privilege programmes and partner offers."
        image={MEDIA.entertainment}
        imageAlt="Luxury hospitality lounge and entertainment venue"
      />

      <section className="bg-white text-[#252525] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363] mb-3">
              What Our Members Say
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#525C68]">
              Featured Smart Deal Dekho privilege card members exploring dining,
              hotel stays, and lifestyle experiences across participating
              venues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-[#F7F7F5] border border-[#E7E4DC] rounded-[2px] p-8 sm:p-10 flex flex-col justify-between min-h-[240px]"
              >
                <div>
                  <p className="text-xs font-medium text-[#0C0B0B] mb-3">
                    {item.focus}
                  </p>
                  <p className="text-base leading-[1.72] text-[#374151]">
                    {item.note}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E2DFD7] flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-[2px] bg-[#AB6034] text-white font-display text-sm font-semibold flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-medium text-[#8D2363]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#6B7480]">{item.label}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        secondaryLabel="View Our Clients"
        secondaryPath="/our-clients"
      />
    </>
  );
}
