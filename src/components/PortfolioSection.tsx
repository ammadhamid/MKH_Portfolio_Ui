import React, { useState, memo, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Eye } from "lucide-react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

// Import project images
import website_Image1 from "/assets/websites/1.png";
import website_Image2 from "/assets/websites/2.png";
import website_Image3 from "/assets/websites/3.png";
import website_Image4 from "/assets/websites/4.png";
import website_Image5 from "/assets/websites/5.png";
import website_Image6 from "/assets/websites/6.png";
import website_Image7 from "/assets/websites/7.png";
import website_Image8 from "/assets/websites/8.png";
import website_Image9 from "/assets/websites/9.png";
// UI UX Portfolio Images
import ui_ux_Image1 from "/assets/ui_ux/1.png";
import ui_ux_Image2 from "/assets/ui_ux/2.png";
import ui_ux_Image3 from "/assets/ui_ux/3.png";
import ui_ux_Image4 from "/assets/ui_ux/4.png";
import ui_ux_Image5 from "/assets/ui_ux/5.png";
import ui_ux_Image6 from "/assets/ui_ux/6.png";
import ui_ux_Image7 from "/assets/ui_ux/7.png";
import ui_ux_Image8 from "/assets/ui_ux/8.png";
// META PORTFOLIO
import meta_image1 from "/assets/meta_portfolio/1.png";
import meta_image2 from "/assets/meta_portfolio/2.png";
import meta_image3 from "/assets/meta_portfolio/3.png";
import meta_image4 from "/assets/meta_portfolio/4.png";
import meta_image5 from "/assets/meta_portfolio/5.png";
import meta_image6 from "/assets/meta_portfolio/6.png";
import meta_image7 from "/assets/meta_portfolio/7.png";
import meta_image8 from "/assets/meta_portfolio/8.png";
// SEO PORTFOLIO
import seo_folio1 from "/assets/seo_portfolio/1.png";
import seo_folio2 from "/assets/seo_portfolio/2.png";
import seo_folio3 from "/assets/seo_portfolio/3.png";
import seo_folio4 from "/assets/seo_portfolio/4.png";
import seo_folio5 from "/assets/seo_portfolio/5.png";
import seo_folio6 from "/assets/seo_portfolio/6.png";

// CREATIVE GRAPHIC DESIGN PORTFOLIO
import creative_design1 from "/assets/creative_graphic/1.png";
import creative_design2 from "/assets/creative_graphic/2.png";
import creative_design3 from "/assets/creative_graphic/3.png";
import creative_design4 from "/assets/creative_graphic/4.jpg";
import creative_design5 from "/assets/creative_graphic/5.png";
import creative_design6 from "/assets/creative_graphic/6.png";
import creative_design15 from "/assets/creative_graphic/15.jpg";
import creative_design16 from "/assets/creative_graphic/16.png";
import creative_design17 from "/assets/creative_graphic/17.png";
import creative_design18 from "/assets/creative_graphic/18.png";
import creative_design19 from "/assets/creative_graphic/19.png";
import creative_design20 from "/assets/creative_graphic/20.png";
import creative_design21 from "/assets/creative_graphic/21.png";
import creative_design23 from "/assets/creative_graphic/23.png";
import creative_design24 from "/assets/creative_graphic/24.png";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  client?: string;
  year: string;
  tags: string[];
  results?: string;
}

const portfolioProjects: Project[] = [
  {
    id: 1,
    title: "Mercury Embroidery",
    category: "Web Development",
    description:
      "Custom embroidery platform built from scratch with React and TypeScript, offering a responsive design and integrated tools for streamlined order management.",
    image: website_Image1,
    year: "2024",
    tags: ["React", "Typescript", "MySql"],
  },
  {
    id: 2,
    title: "Grabcos",
    category: "Web Development",
    description:
      "Modern e-commerce platform built from scratch on WordPress and WooCommerce, delivering a fully responsive design and integrated tools for smooth shopping.",
    image: website_Image2,
    year: "2024",
    tags: ["Wordpress", "Woo Commerce"],
  },
  {
    id: 3,
    title: "Hostalig",
    category: "Web Development",
    description:
      "Comprehensive hosting platform built from scratch using HTML, CSS, JavaScript, and Bootstrap, featuring WHMCS integration for automated plans, billing, and client management.",
    image: website_Image3,
    year: "2025",
    tags: ["HTML", "CSS", "JS", "BootStrap"],
  },
  {
    id: 4,
    title: "Dermstore",
    category: "Web Development",
    description:
      "Modern e-commerce platform crafted with Astro, delivering lightning-fast performance, a fully responsive design, SEO-optimized content, and integrated tools for a seamless shopping ",
    image: website_Image4,
    year: "2023",
    tags: ["Astro", "TypeScript"],
  },
  {
    id: 5,
    title: "WA Sender",
    category: "Web Development",
    description:
      "Advanced WhatsApp messaging platform built with HTML, JavaScript, and Bootstrap, providing automated bulk campaigns, contact management, and real-time analytics for lead generation.",
    image: website_Image5,
    year: "2025",
    tags: ["HTML", "JS", "BOOTSTRAP"],
  },
  {
    id: 6,
    title: "The Adler",
    category: "Web Development",
    description:
      "SEO-optimized web platform built with React, TypeScript, and Node.js, implementing strategic campaigns and performance enhancements for top local search rankings.",
    image: website_Image6,
    year: "2023",
    tags: ["React", "Typescript", "NodeJs"],
  },
  {
    id: 7,
    title: "Calvence",
    category: "Web Development",
    description:
      "Modern e-commerce platform built from scratch on WordPress and WooCommerce, featuring a fully responsive design and integrated tools for smooth shopping.",
    image: website_Image7,
    year: "2025",
    tags: ["Wordpress", "WooCommerce"],
  },
  {
    id: 8,
    title: "The Perfume Shop",
    category: "Web Development",
    description:
      "Modern e-commerce platform built from scratch on Shopify and custom apps, featuring a fully responsive design and seamlessly integrated tools for smooth shopping.",
    image: website_Image8,
    year: "2025",
    tags: ["Shopify", "Liquid"],
  },
  {
    id: 9,
    title: "Pakistan Neutrition",
    category: "Web Development",
    description:
      "Modern nutrition platform built from scratch on WordPress and WooCommerce, featuring a fully responsive design and integrated tools for smooth shopping.",
    image: website_Image9,
    year: "2025",
    tags: ["Wordpress", "WooCommerce"],
  },
  {
    id: 10,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image1,
    year: "2022",
    tags: [""],
  },
  {
    id: 11,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image2,
    year: "2025",
    tags: [""],
  },
  {
    id: 12,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image3,
    year: "2025",
    tags: [""],
  },
  {
    id: 13,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image4,
    year: "2025",
    tags: [""],
  },
  {
    id: 14,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image5,
    year: "2022",
    tags: [""],
  },
  {
    id: 15,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image6,
    year: "2025",
    tags: [""],
  },
  {
    id: 16,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image7,
    year: "2023",
    tags: [""],
  },
  {
    id: 17,
    title: "",
    category: "UI/UX",
    description: "",
    image: ui_ux_Image8,
    year: "2024",
    tags: [""],
  },
  {
    id: 18,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image1,
    year: "2024",
    tags: [""],
  },

  {
    id: 19,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image2,
    year: "2024",
    tags: [""],
  },

  {
    id: 20,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image3,
    year: "2024",
    tags: [""],
  },

  {
    id: 21,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image4,
    year: "2024",
    tags: [""],
  },

  {
    id: 22,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image5,
    year: "2024",
    tags: [""],
  },

  {
    id: 23,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image6,
    year: "2024",
    tags: [""],
  },

  {
    id: 24,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image7,
    year: "2024",
    tags: [""],
  },
  {
    id: 25,
    title: "",
    category: "Meta Marketing",
    description: "",
    image: meta_image8,
    year: "2024",
    tags: [""],
  },
  {
    id: 26,
    title: "",
    category: "SEO",
    description: "",
    image: seo_folio1,
    year: "2022",
    tags: [""],
  },

  {
    id: 27,
    title: "",
    category: "SEO",
    description: "",
    image: seo_folio2,
    year: "2024",
    tags: [""],
  },

  {
    id: 28,
    title: "",
    category: "SEO",
    description: "",
    image: seo_folio3,
    year: "2022",
    tags: [""],
  },

  {
    id: 29,
    title: "",
    category: "SEO",
    description: "",
    image: seo_folio4,
    year: "2024",
    tags: [""],
  },

  {
    id: 30,
    title: "",
    category: "SEO",
    description: "",
    image: seo_folio5,
    year: "2024",
    tags: [""],
  },

  {
    id: 31,
    title: "",
    category: "SEO",
    description: "",
    image: seo_folio6,
    year: "2024",
    tags: [""],
  },
  {
    id: 32,
    title: "",
    category: "SEO",
    description: "",
    image: seo_folio1,
    year: "2024",
    tags: [""],
  },
  {
    id: 33,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design1,
    year: "2024",
    tags: [""],
  },
  {
    id: 34,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design2,
    year: "2024",
    tags: [""],
  },
  {
    id: 35,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design3,
    year: "2024",
    tags: [""],
  },
  {
    id: 36,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design4,
    year: "2024",
    tags: [""],
  },
  {
    id: 37,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design5,
    year: "2024",
    tags: [""],
  },
  {
    id: 38,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design6,
    year: "2024",
    tags: [""],
  },
  {
    id: 47,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design15,
    year: "2024",
    tags: [""],
  },
  {
    id: 48,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design16,
    year: "2024",
    tags: [""],
  },
  {
    id: 49,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design17,
    year: "2024",
    tags: [""],
  },
  {
    id: 50,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design18,
    year: "2024",
    tags: [""],
  },
  {
    id: 51,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design19,
    year: "2024",
    tags: [""],
  },
  {
    id: 52,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design20,
    year: "2024",
    tags: [""],
  },
  {
    id: 53,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design21,
    year: "2024",
    tags: [""],
  },
  {
    id: 55,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design23,
    year: "2024",
    tags: [""],
  },
  {
    id: 56,
    title: "",
    category: "Creative Graphic Design",
    description: "",
    image: creative_design24,
    year: "2024",
    tags: [""],
  },
];

const categories = [
  "All Projects",
  "Web Development",
  "Creative Graphic Design",
  "UI/UX",
  "Meta Marketing",
  "SEO",
];

const PortfolioSection = memo(() => {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All Projects"
        ? portfolioProjects
        : portfolioProjects.filter(
            (project) => project.category === activeFilter
          ),
    [activeFilter]
  );

  return (
    <section id="portfolio" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title text-white">Our Portfolio</h2>
          <p className="section-subtitle text-white/80">
            Explore our diverse range of successful projects that showcase our
            expertise in delivering exceptional digital solutions across various
            industries.
          </p>
        </motion.div>

        {/* Filter Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`nav-btn bg-black/80 text-white ${
                activeFilter === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="project-card group bg-black"
                onClick={() => setSelectedProject(project)}
              >
                {/* Project Image */}
                <div className="portfolio-image aspect-[4/3] mb-6">
                  <LazyLoadImage
                    src={project.image}
                    alt={project.title}
                    effect="blur"
                    className="w-full h-full  object-cover"
                  />

                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Project Info */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="category-badge">{project.category}</div>
                    <span className="text-sm text-white/70">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-boldt group-hover:t text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-white/80 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-primary/5 text-primary rounded-full border border-primary/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 group">
              <a href="/services">
              Our Services
              </a>
              <ExternalLink className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
            <button className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-foreground border border-border font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-300">
              <a href="/contact">
              Discuss Your Project
              </a>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-black rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-6">
                <img
                  loading="lazy"
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full aspect-[16/10] object-cover rounded-xl"
                />

                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {selectedProject.title}
                    </h3>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="text-muted-foreground hover:text-primaryl"
                    >
                      ✕
                    </button>
                  </div>

                  <p className="text-white/80 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {selectedProject.client && (
                      <div>
                        <span className="font-semibold text-white/70">
                          Client: {selectedProject.client}
                        </span>
                      </div>
                    )}
                    <div>
                      <span className="font-semibold text-white/70">
                        Year: {selectedProject.year}
                      </span>
                    </div>
                  </div>

                  {selectedProject.results && (
                    <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                      <span className="font-semibold text-primary">
                        Result: {selectedProject.results}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

export default PortfolioSection;
