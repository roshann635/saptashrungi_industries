import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';

import { projectAPI } from '../services/api';
import { INITIAL_PROJECTS } from '../utils/seedData';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProjectCard from '../components/common/ProjectCard';
import SectionHeading from '../components/common/SectionHeading';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';

const PROJECT_CATEGORIES = [
  'All',
  'Office Interiors',
  'Educational Institutions',
  'Auditorium Projects',
  'Residential Projects',
  'Commercial Spaces'
];

const ProjectsPage = () => {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const { data } = await projectAPI.getAll({ limit: 50 });
        if (data.data && data.data.length > 0) {
          setProjects(data.data);
        }
      } catch (err) {
        console.log('Using initial projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filtered = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Projects & Installations | Saptashrungi Furniture</title>
        <meta
          name="description"
          content="Explore completed commercial, educational, and auditorium furniture installations by Saptashrungi Furniture across Maharashtra."
        />
      </Helmet>

      {/* Header Banner */}
      <div className="bg-forest-dark text-white py-12 border-b border-forest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Projects & Portfolio' }]} light />
          <div className="mt-4 max-w-3xl">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Featured Installations & Projects
            </h1>
            <p className="mt-3 text-sm md:text-base text-white/80 font-light">
              A showcase of completed furniture assignments across corporate headquarters, colleges, auditoriums, and bespoke residences.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-beige">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-forest text-white shadow-md'
                  : 'bg-white text-muted hover:text-charcoal hover:bg-beige/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        {loading ? (
          <Loader size="lg" text="Loading completed projects..." />
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <FolderGit2 className="w-12 h-12 text-muted mx-auto mb-3" />
            <h3 className="font-heading text-lg font-bold text-forest-dark">No projects in this category</h3>
            <p className="text-xs text-muted mt-1">Please select another category or contact us for client case studies.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((proj, idx) => (
              <ProjectCard key={proj._id || proj.slug} project={proj} index={idx} />
            ))}
          </div>
        )}

        {/* Commercial Inquiry CTA */}
        <div className="mt-16 bg-white p-8 rounded-2xl border border-beige shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-xl font-bold text-forest-dark">
              Planning a commercial or institutional project?
            </h3>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Our engineering team can review your CAD drawings and provide turn-key furniture manufacturing estimates.
            </p>
          </div>
          <Button to="/contact" variant="primary" size="md">
            Discuss Your Project
          </Button>
        </div>
      </div>
    </>
  );
};

export default ProjectsPage;
