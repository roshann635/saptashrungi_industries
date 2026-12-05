import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle2, Calendar, Building, ArrowRight } from 'lucide-react';

import { projectAPI } from '../services/api';
import { INITIAL_PROJECTS } from '../utils/seedData';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import ProjectCard from '../components/common/ProjectCard';

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const { data } = await projectAPI.getBySlug(slug);
        if (data.data) {
          setProject(data.data);
        } else {
          const local = INITIAL_PROJECTS.find((p) => p.slug === slug);
          setProject(local || null);
        }
      } catch (err) {
        const local = INITIAL_PROJECTS.find((p) => p.slug === slug);
        setProject(local || null);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader size="lg" text="Loading project details..." />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <h2 className="font-heading text-2xl font-bold text-forest-dark mb-4">
          Project Not Found
        </h2>
        <Button to="/projects" variant="primary">
          Back to Projects
        </Button>
      </div>
    );
  }

  const images = project.images && project.images.length > 0
    ? project.images
    : [{ url: `/images/projects/${project.slug}.svg` }];

  const otherProjects = INITIAL_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{`${project.title} | Saptashrungi Furniture Projects`}</title>
        <meta
          name="description"
          content={project.shortDescription || `Project installation review for ${project.title} by Saptashrungi Furniture.`}
        />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[
            { label: 'Projects', to: '/projects' },
            { label: project.title }
          ]}
        />

        {/* Project Header */}
        <div className="mt-4 mb-8">
          <span className="inline-block bg-wood/10 text-wood text-xs font-bold px-3 py-1 rounded-full mb-3">
            {project.category}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-dark">
            {project.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 mt-4 text-xs sm:text-sm text-muted">
            {project.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-wood" /> {project.location}
              </span>
            )}
            {project.completionDate && (
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-wood" /> {project.completionDate}
              </span>
            )}
          </div>
        </div>

        {/* Visual Showcase (Main Image + Gallery) */}
        <div className="space-y-4">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F3EFE6] border border-beige shadow-md">
            <img
              src={images[activeImage]?.url || images[0].url}
              alt={project.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `/images/projects/${project.slug}.svg`;
              }}
              className="w-full h-full object-contain p-4"
            />
          </div>

          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-24 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImage === idx ? 'border-forest shadow-md' : 'border-beige opacity-70'
                  }`}
                >
                  <img
                    src={img.url}
                    alt=""
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `/images/projects/${project.slug}.svg`;
                    }}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
          {/* 2 Cols: Description */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-heading text-2xl font-bold text-forest-dark">
              Project Overview & Execution
            </h3>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-light whitespace-pre-line">
              {project.description || project.shortDescription}
            </p>
          </div>

          {/* 1 Col: Furniture Supplied Checklist & CTA */}
          <div className="space-y-6">
            {project.furnitureSupplied && project.furnitureSupplied.length > 0 && (
              <div className="bg-white p-6 rounded-2xl border border-beige shadow-sm">
                <h4 className="font-heading text-lg font-bold text-forest-dark mb-4">
                  Furniture Solutions Supplied
                </h4>
                <ul className="space-y-2.5 text-xs text-charcoal/80">
                  {project.furnitureSupplied.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-wood flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-forest-dark text-white p-6 rounded-2xl">
              <h4 className="font-heading text-lg font-bold mb-2">
                Need similar furniture manufactured?
              </h4>
              <p className="text-xs text-white/70 mb-4 leading-relaxed font-light">
                Send us your layout drawings or tender bill of quantities for customized production.
              </p>
              <Button to="/request-quote" variant="wood" size="sm" className="w-full">
                Request a Custom Quote
              </Button>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        <div className="mt-20 pt-12 border-t border-beige">
          <h3 className="font-heading text-2xl font-bold text-forest-dark mb-8">
            Other Completed Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherProjects.map((p, idx) => (
              <ProjectCard key={p._id || p.slug} project={p} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetailPage;
