import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";
import Ornament from "@/components/ornament/Ornament";
import EmblemField from "@/components/ornament/Emblem";
import ContactForm from "@/components/contact/ContactForm";
import ShowroomDetails from "@/components/contact/ShowroomDetails";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a private viewing or visit the Vasundhara Diamond Roofs flagship showroom in Hyderabad.",
};

/**
 * /CONTACT — three bands, and the same chapter rhythm as every other page.
 *
 *   Page intro   deep teal      DARK
 *   The enquiry  ivory          light
 *   The showroom teal-night     DARK
 *
 * WHAT IT REPLACED. The page was an intro and then one ivory section
 * carrying a form on the left and an address block on the right, at equal
 * weight, on a single unbroken ground. It read as a support page on a
 * jewellery site rather than as part of one, and it asked the visitor to do
 * two unrelated things at once.
 *
 * Splitting the two apart lets each one be a whole thought: an invitation
 * beside the form, then the showroom as its own dark band with the
 * photograph at real size. The two ways of reaching the house are now
 * sequential rather than competing, and the page closes on the deepest
 * ground on the site — the way the landing page does.
 */
export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Visit Us"
        title="Book a private viewing."
        intro="Prefer to browse away from the showroom floor? Tell us what you're looking for and we'll set aside the time and the pieces before you arrive."
      />

      <section
        id="enquiry"
        className="relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 text-accent"
        >
          <EmblemField
            id="enquiry"
            scale={118}
            strength="quiet"
            className="[mask-image:linear-gradient(to_right,black_0%,transparent_38%)]"
          />
        </div>

        <Container className="relative">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            {/* The invitation. It exists so the form is answering something
                rather than sitting on the page as a bare set of fields —
                and it holds the left column open, which is what stops the
                form from running the full width and reading as a checkout. */}
            <Reveal className="flex flex-col gap-5 lg:col-span-5">
              <span className="type-label text-accent">The Enquiry</span>
              <h2 className="type-h2 text-text">Tell us what you have in mind.</h2>
              <Ornament className="my-1 w-32" size="sm" />
              <p className="type-lead text-muted">
                A commission, a bridal suite, a stone you have been carrying around for
                years, or nothing more definite than an occasion and a date. All of it is
                a good place to start.
              </p>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <ShowroomDetails />
    </>
  );
}
