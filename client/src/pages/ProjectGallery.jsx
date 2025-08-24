import React, { useState, useEffect } from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import '../styles/ProjectGallery.css';
import { Briefcase, Building2, BadgeDollarSign } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ProjectModal = ({ project, onClose }) => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function fetchImages() {
      try {
        const response = await fetch(`http://localhost:5000/api/projects/${project.id}/images`);
        const data = await response.json();
        setImages(data); // expects: ['img1.jpg', 'img2.jpg']
      } catch (err) {
        console.error("Error fetching images for project:", project.id, err);
      }
    }

    fetchImages();
  }, [project.id]);

  return (
    <motion.div
      className="modal-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <button className="prj-close-button" onClick={onClose}>
          &times;
        </button>

        <Carousel
          showThumbs={false}
          showStatus={false}
          showIndicators={true}
          infiniteLoop
          renderArrowPrev={(onClickHandler, hasPrev) =>
            hasPrev && (
              <button className="carousel-arrow left" onClick={onClickHandler}>
                &#10094;
              </button>
            )
          }
          renderArrowNext={(onClickHandler, hasNext) =>
            hasNext && (
              <button className="carousel-arrow right" onClick={onClickHandler}>
                &#10095;
              </button>
            )
          }
        >
          {images.length > 0 ? (
            images.map((url) => (
              <div className="carousel-image-container" key={url}>
                <img
                  loading="lazy"
                  src={`http://localhost:5000/images/${url}`}
                  alt={`Project ${url}`}
                  className="carousel-image"
                />
              </div>
            ))
          ) : (
            <div className="carousel-image-container">
              <div className="carousel-image-wrapper">
                <img
                  src={`http://localhost:5000/images/${project.thumbnail}`}
                  alt={project.project_title}
                  className="carousel-image"
                />
              </div>
            </div>
          )}
        </Carousel>

        <div className="modal-details">
          <h2 className="modal-title">
            {project.project_name || project.project_title}
          </h2>
          {project.project_name && (
            <p className="modal-subtitle">{project.project_title}</p>
          )}

          <div className="modal-info-row">
            <div className="modal-info-item">
              <Briefcase size={18} className="info-icon" />
              <span>{project.contractor_name}</span>
            </div>
            <div className="modal-info-item">
              <Building2 size={18} className="info-icon" />
              <span>{project.consultant_name}</span>
            </div>
            {project.contract_value && (
              <div className="modal-info-item">
                <BadgeDollarSign size={18} className="info-icon" />
                <span>{project.contract_value}</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectGallery = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('http://localhost:5000/api/projects');
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error('Failed to fetch projects:', err);
      }
    }
    fetchProjects();
  }, []);


  return (
    <>
      <div className="gallery-header">
        <h1 className="gallery-title">Our Projects</h1>
        <p className="gallery-subtext">
          Discover our portfolio of exceptional construction and development projects
        </p>
      </div>
      <div className="masonry-container">
        {projects.map((project) => (
          <div
            key={project.id}
            className="masonry-item"
            onClick={() => setSelectedProject(project)}
          >
            <img
              src={`http://localhost:5000/images/${project.thumbnail}`}
              alt={project.project_title}
              className="masonry-img"
            />
            <div className="overlay">
              <div className="overlay-content">
                <h3>{project.project_name || project.project_title}</h3>
                <button className="view-button">View Details</button>
              </div>
            </div>
          </div>
        ))}
        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ProjectGallery;
