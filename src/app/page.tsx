"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Activity, Award, Car, Heart, Search } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="circleGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="New Janta Hospital"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "plain",
      }}
      title="Expert Care, Compassionate Healing."
      description="At New Janta Hospital, we provide round-the-clock medical attention with a dedicated team of experts. Serving the Lucknow community with excellence."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+919454957086",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-with-bicycle-going-work_23-2149396249.jpg",
          imageAlt: "Hospital Building",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/group-medical-professionals-icu-ready-coronavirus-patients_53876-138953.jpg",
          imageAlt: "Medical Staff",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-desk-with-computer-hospital-ward-clinic-check-patient-information-files-space-with-monitor-used-online-medical-documents-healthcare-system-emergency-room_482257-34892.jpg",
          imageAlt: "Hospital Facility",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/black-female-doctor-showing-couple-their-electronic-medical-record-touchpad-while-communicating-with-them-clinic_637285-1768.jpg",
          imageAlt: "Care Services",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-abstract-background-interior-view-looking-out-toward-empty-office-lobby-entrance-doors-glass-curtain-wall-with-frame_1339-6359.jpg",
          imageAlt: "Reception",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/preparation-blood-injections-cosmetologist-puts-tube-blood-centrifuge_651396-3082.jpg",
          imageAlt: "Technology",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Your Health, Our Priority."
      description="We are committed to providing world-class medical facilities and personalized care to every patient who walks through our doors. Our hospital is built on the pillars of trust, integrity, and excellence."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Activity,
          title: "Emergency Care",
          description: "24/7 round-the-clock medical assistance.",
        },
        {
          icon: Heart,
          title: "General Medicine",
          description: "Expert doctors for all general health queries.",
        },
        {
          icon: Award,
          title: "Maternity Ward",
          description: "Safe and professional maternity care services.",
        },
        {
          icon: Search,
          title: "Diagnostic Lab",
          description: "Advanced diagnostic and testing services.",
        },
        {
          icon: Car,
          title: "Ambulance Service",
          description: "Fast and reliable patient transportation.",
        },
      ]}
      title="Comprehensive Healthcare Services"
      description="We offer 24/7 medical services with state-of-the-art facilities."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",
          value: "50+",
          title: "Dedicated Staff",
          items: [
            "Expert Doctors",
            "Polite Nurses",
          ],
        },
        {
          id: "2",
          value: "120+",
          title: "Google Reviews",
          items: [
            "Proven Track Record",
            "5.0 Rating",
          ],
        },
        {
          id: "3",
          value: "24/7",
          title: "Service Availability",
          items: [
            "Emergency Response",
            "Open All Days",
          ],
        },
      ]}
      title="Our Hospital at a Glance"
      description="Trusted by thousands of families in Lucknow."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Rahul Verma",
          handle: "@rahul",
          testimonial: "Excellent service and very clean hospital. Best medical services in the area.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/injured-senior-man-with-neck-brace-laying-bed-suffering-after-accident-discussing-with-doctor-medical-visit-assistant-taking-notes-clipboard_482257-2275.jpg",
        },
        {
          id: "2",
          name: "Anita Singh",
          handle: "@anita",
          testimonial: "Best hospital in Buddheshwar. The staff is polite and doctors are truly helpful.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-doctor-reading-diagnosis-from-clipboard_482257-4509.jpg",
        },
        {
          id: "3",
          name: "Vikram Kumar",
          handle: "@vikram",
          testimonial: "Very nice hospital, helping nature of staff and doctors. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17885.jpg",
        },
        {
          id: "4",
          name: "Sita Devi",
          handle: "@sita",
          testimonial: "Professional care and very responsive. Good facility.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-doctor-patient_1170-2160.jpg",
        },
        {
          id: "5",
          name: "Amit Gupta",
          handle: "@amit",
          testimonial: "Great treatment experience. Really appreciate the clean environment.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-suffering-from-infertility_23-2149430773.jpg",
        },
      ]}
      showRating={true}
      title="Patient Stories"
      description="Experience our care through the words of our patients."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Is the hospital open 24/7?",
          content: "Yes, we are open 24 hours a day, 7 days a week.",
        },
        {
          id: "2",
          title: "Where are you located?",
          content: "We are located at Budheshwar Chawraha, Dubagga Rd, Lucknow.",
        },
        {
          id: "3",
          title: "How can I contact you?",
          content: "You can reach us at 094549 57086.",
        },
        {
          id: "4",
          title: "Are emergency services available?",
          content: "Yes, our emergency unit is fully equipped and open 24/7.",
        },
        {
          id: "5",
          title: "Do you accept insurance?",
          content: "We partner with several major insurance providers. Please contact our front desk for verification.",
        },
      ]}
      title="Frequently Asked Questions"
      description="We are here to answer your queries."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Health Council",
        "Medical Association",
        "Nursing Board",
        "Diagnostic Society",
        "Research Institute",
        "Emergency Alliance",
        "Pharmacy Partners",
      ]}
      title="Trusted Partners & Accreditation"
      description="Affiliated with top medical standards."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Need Urgent Medical Attention?"
      description="Call us now or visit our center for immediate care."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/bathroom-sign-door-inside_23-2149936878.jpg"
      logoText="New Janta Hospital"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Quick Contact",
          items: [
            {
              label: "Call Us",
              href: "tel:+919454957086",
            },
            {
              label: "Directions",
              href: "https://maps.google.com",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
