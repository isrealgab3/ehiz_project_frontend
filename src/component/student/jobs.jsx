import React, { useState } from 'react';
import { Search, MapPin, Clock, DollarSign, Building2, Filter, ChevronDown, Bookmark, BookmarkCheck, ExternalLink, Calendar, Users, Briefcase, X } from 'lucide-react';
import "../../css/student/jobs.css";

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState(new Set());

  // Template job data
  const jobs = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      type: 'Full-time',
      remote: true,
      salary: '$120,000 - $160,000',
      postedDate: '2 days ago',
      category: 'technology',
      description: 'We are looking for a senior software engineer to join our growing team...',
      requirements: ['5+ years experience', 'React/Node.js', 'Team leadership'],
      benefits: ['Health Insurance', 'Remote Work', '401k Matching'],
      applicants: 45,
      companyLogo: '/placeholder.svg?height=60&width=60'
    },
    {
      id: 2,
      title: 'Marketing Manager',
      company: 'Creative Agency Inc',
      location: 'New York, NY',
      type: 'Full-time',
      remote: false,
      salary: '$80,000 - $100,000',
      postedDate: '1 week ago',
      category: 'marketing',
      description: 'Join our dynamic marketing team and lead innovative campaigns...',
      requirements: ['3+ years marketing experience', 'Digital marketing', 'Analytics'],
      benefits: ['Health Insurance', 'Flexible Hours', 'Professional Development'],
      applicants: 32,
      companyLogo: '/placeholder.svg?height=60&width=60'
    },
    {
      id: 3,
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Austin, TX',
      type: 'Full-time',
      remote: true,
      salary: '$110,000 - $140,000',
      postedDate: '3 days ago',
      category: 'data',
      description: 'Seeking a data scientist to drive insights and machine learning initiatives...',
      requirements: ['PhD in Data Science', 'Python/R', 'Machine Learning'],
      benefits: ['Stock Options', 'Remote Work', 'Learning Budget'],
      applicants: 28,
      companyLogo: '/placeholder.svg?height=60&width=60'
    },
    {
      id: 4,
      title: 'UX Designer',
      company: 'Design Studio',
      location: 'Los Angeles, CA',
      type: 'Contract',
      remote: true,
      salary: '$70 - $90/hour',
      postedDate: '5 days ago',
      category: 'design',
      description: 'Create exceptional user experiences for our client projects...',
      requirements: ['Portfolio required', 'Figma/Sketch', '3+ years UX'],
      benefits: ['Flexible Schedule', 'Creative Freedom', 'Top-tier Clients'],
      applicants: 67,
      companyLogo: '/placeholder.svg?height=60&width=60'
    },
    {
      id: 5,
      title: 'Financial Analyst',
      company: 'Investment Group',
      location: 'Chicago, IL',
      type: 'Full-time',
      remote: false,
      salary: '$75,000 - $95,000',
      postedDate: '1 day ago',
      category: 'finance',
      description: 'Analyze financial data and provide strategic recommendations...',
      requirements: ['CFA preferred', 'Excel/SQL', 'Financial modeling'],
      benefits: ['Bonus Structure', 'Health Insurance', 'Career Growth'],
      applicants: 23,
      companyLogo: '/placeholder.svg?height=60&width=60'
    },
    {
      id: 6,
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'Seattle, WA',
      type: 'Full-time',
      remote: true,
      salary: '$130,000 - $170,000',
      postedDate: '4 days ago',
      category: 'product',
      description: 'Lead product strategy and development for our innovative platform...',
      requirements: ['5+ years PM experience', 'Agile methodology', 'Technical background'],
      benefits: ['Equity Package', 'Unlimited PTO', 'Remote First'],
      applicants: 89,
      companyLogo: '/placeholder.svg?height=60&width=60'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'technology', label: 'Technology' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'design', label: 'Design' },
    { value: 'finance', label: 'Finance' },
    { value: 'data', label: 'Data Science' },
    { value: 'product', label: 'Product Management' }
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'remote', label: 'Remote' },
    { value: 'san-francisco', label: 'San Francisco, CA' },
    { value: 'new-york', label: 'New York, NY' },
    { value: 'austin', label: 'Austin, TX' },
    { value: 'los-angeles', label: 'Los Angeles, CA' },
    { value: 'chicago', label: 'Chicago, IL' },
    { value: 'seattle', label: 'Seattle, WA' }
  ];

  const jobTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' }
  ];

  const toggleSaveJob = (jobId) => {
    const newSavedJobs = new Set(savedJobs);
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
    } else {
      newSavedJobs.add(jobId);
    }
    setSavedJobs(newSavedJobs);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || 
                           (selectedLocation === 'remote' && job.remote) ||
                           job.location.toLowerCase().includes(selectedLocation.replace('-', ' '));
    const matchesType = selectedType === 'all' || job.type.toLowerCase().replace('-', ' ') === selectedType.replace('-', ' ');
    
    return matchesSearch && matchesCategory && matchesLocation && matchesType;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.postedDate) - new Date(a.postedDate);
      case 'oldest':
        return new Date(a.postedDate) - new Date(b.postedDate);
      case 'salary-high':
        return parseInt(b.salary.replace(/[^0-9]/g, '')) - parseInt(a.salary.replace(/[^0-9]/g, ''));
      case 'salary-low':
        return parseInt(a.salary.replace(/[^0-9]/g, '')) - parseInt(b.salary.replace(/[^0-9]/g, ''));
      case 'applicants':
        return b.applicants - a.applicants;
      default:
        return 0;
    }
  });

  return (
    <div className="jobs-page">
      <div className="jobs-container">
        {/* Header */}
        <div className="jobs-header">
          <div className="header-content">
            <h1 className="page-title">Job Opportunities</h1>
            <p className="page-subtitle">
              Discover career opportunities shared by fellow alumni
            </p>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">{jobs.length}</span>
              <span className="stat-label">Active Jobs</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">150+</span>
              <span className="stat-label">Companies</span>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="search-section">
          <div className="search-bar">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <button 
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} />
              Filters
              <ChevronDown className={`chevron ${showFilters ? 'rotated' : ''}`} size={16} />
            </button>
          </div>

          {/* Filters Panel */}
          <div className={`filters-panel ${showFilters ? 'show' : ''}`}>
            <div className="filters-grid">
              <div className="filter-group">
                <label className="filter-label">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="filter-select"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="filter-select"
                >
                  {locations.map(location => (
                    <option key={location.value} value={location.value}>
                      {location.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Job Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="filter-select"
                >
                  {jobTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="filter-select"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="salary-high">Salary: High to Low</option>
                  <option value="salary-low">Salary: Low to High</option>
                  <option value="applicants">Most Popular</option>
                </select>
              </div>
            </div>

            <div className="filter-actions">
              <button 
                className="clear-filters"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedLocation('all');
                  setSelectedType('all');
                  setSortBy('newest');
                  setSearchTerm('');
                }}
              >
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="results-summary">
          <p className="results-text">
            Showing {sortedJobs.length} of {jobs.length} jobs
          </p>
        </div>

        {/* Job Listings */}
        <div className="jobs-grid">
          {sortedJobs.map(job => (
            <div key={job.id} className="job-card">
              <div className="job-header">
                <div className="company-info">
                  <img 
                    src={job.companyLogo || "/placeholder.svg"} 
                    alt={`${job.company} logo`}
                    className="company-logo"
                  />
                  <div className="company-details">
                    <h3 className="job-title">{job.title}</h3>
                    <p className="company-name">{job.company}</p>
                  </div>
                </div>
                <button 
                  className={`save-button ${savedJobs.has(job.id) ? 'saved' : ''}`}
                  onClick={() => toggleSaveJob(job.id)}
                >
                  {savedJobs.has(job.id) ? 
                    <BookmarkCheck size={20} /> : 
                    <Bookmark size={20} />
                  }
                </button>
              </div>

              <div className="job-meta">
                <div className="meta-item">
                  <MapPin size={16} />
                  <span>{job.location}</span>
                  {job.remote && <span className="remote-badge">Remote</span>}
                </div>
                <div className="meta-item">
                  <Briefcase size={16} />
                  <span>{job.type}</span>
                </div>
                <div className="meta-item">
                  <DollarSign size={16} />
                  <span>{job.salary}</span>
                </div>
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{job.postedDate}</span>
                </div>
              </div>

              <p className="job-description">{job.description}</p>

              <div className="job-requirements">
                <h4 className="requirements-title">Key Requirements:</h4>
                <div className="requirements-list">
                  {job.requirements.slice(0, 3).map((req, index) => (
                    <span key={index} className="requirement-tag">{req}</span>
                  ))}
                </div>
              </div>

              <div className="job-benefits">
                <h4 className="benefits-title">Benefits:</h4>
                <div className="benefits-list">
                  {job.benefits.slice(0, 3).map((benefit, index) => (
                    <span key={index} className="benefit-tag">{benefit}</span>
                  ))}
                </div>
              </div>

              <div className="job-footer">
                <div className="applicants-info">
                  <Users size={16} />
                  <span>{job.applicants} applicants</span>
                </div>
                <div className="job-actions">
                  <button className="btn-secondary">
                    View Details
                  </button>
                  <button className="btn-primary">
                    Apply Now
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {sortedJobs.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <Briefcase size={48} />
            </div>
            <h3 className="empty-title">No jobs found</h3>
            <p className="empty-description">
              Try adjusting your search criteria or filters to find more opportunities.
            </p>
            <button 
              className="btn-primary"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedLocation('all');
                setSelectedType('all');
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Load More */}
        {sortedJobs.length > 0 && (
          <div className="load-more-section">
            <button className="btn-outline">
              Load More Jobs
            </button>
          </div>
        )}
      </div>
    </div>
  );
}