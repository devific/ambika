import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, RefreshCw, Eye, HeartHandshake, Gem } from "lucide-react";
import { SectionWrapper } from "../ui/SectionWrapper";
import { Button } from "../ui/Button";
import { IMAGES } from "../../constants";

// Testimonial
export const Testimonial: React.FC = () => {
  return (
    <section className="relative py-32 bg-plum-950 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 opacity-20">
        <img
          src={IMAGES.TESTIMONIAL_BG}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-plum-950 via-plum-900/90 to-plum-950" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white/5 backdrop-blur-sm p-12 rounded-3xl border border-white/10"
        >
          <span className="text-gold-400 font-serif text-xl italic mb-6 block">
            Testimonial
          </span>
          <h3 className="text-3xl md:text-4xl font-serif text-white mb-8 leading-snug">
            "I have been a customer to shop at Ambika Jewellers since I started.
            Their designs, quality of gold, and service are truly exceptional.
            Every visit feels like coming home."
          </h3>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-plum-900 font-bold text-xl font-serif">
              N
            </div>
            <div className="text-left">
              <p className="text-white font-bold tracking-wide">
                Nalini Jadhav
              </p>
              <p className="text-gold-400 text-sm">Loyal Customer</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Promises
export const Promises: React.FC = () => {
  const features = [
    { icon: ShieldCheck, text: "100% Hallmark Jewellery" },
    { icon: RefreshCw, text: "100% Exchange" },
    { icon: Eye, text: "100% Transparency" },
    { icon: HeartHandshake, text: "Trusted Relationship since 1998" },
    { icon: Gem, text: "Variety in Designs" },
  ];

  return (
    <SectionWrapper className="bg-sand-50">
      <h2 className="text-center text-4xl font-serif text-plum-950 mb-16">
        OUR PROMISES
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -10 }}
            className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:border-gold-200"
          >
            <div className="w-16 h-16 rounded-full bg-sand-100 flex items-center justify-center mb-6 text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-colors">
              <feature.icon size={32} strokeWidth={1.5} />
            </div>
            <p className="text-plum-900 font-medium text-lg leading-tight">
              {feature.text}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

// Blog
export const Blog: React.FC = () => {
  const blogs = [
    {
      title: "TEMPLE BANGLES",
      desc: "Temple jewelry is inspired by the temple traditions. Intricately crafted designs found in temple architecture.",
      img: IMAGES.BLOG_BANGLES,
    },
    {
      title: "TEMPLE SET",
      desc: "Among the temple jewelry, temple jewelry is the most graceful and elegant style for women in temple traditions.",
      img: IMAGES.BLOG_SET,
    },
  ];

  return (
    <SectionWrapper className="pt-0 lg:pt-0">
      <h2 className="text-center text-4xl font-serif text-plum-950 mb-16">
        BLOG
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {blogs.map((blog, idx) => (
          <div
            key={idx}
            className="flex flex-col lg:flex-row gap-8 bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:border-gold-200 transition-colors"
          >
            <div className="w-full lg:w-1/2 aspect-square rounded-xl overflow-hidden">
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-start">
              <h3 className="text-2xl font-serif text-plum-950 mb-4">
                {blog.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                {blog.desc}
              </p>
              <Button
                variant="ghost"
                className="px-0 hover:bg-transparent text-gold-600 hover:text-plum-900"
              >
                KNOW MORE
              </Button>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
