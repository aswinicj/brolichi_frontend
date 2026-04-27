import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(`${API_URL}/jobs/`);

        if (!response.ok) {
          throw new Error('Failed to fetch jobs');
        }

        const data = await response.json();

        console.log('Jobs API Response:', data);

        setJobs(data);
      } catch (err) {
        console.error(err);
        setError('Unable to load jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <main className="page-wrapper">

      {/* HERO */}
      <section style={{ padding: '80px 0 40px' }}>
        <div className="container">
          <span
            style={{
              color: '#f5a623',
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 16,
            }}
          >
            JOIN OUR TEAM
          </span>

          <h1
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#111827',
              marginBottom: 20,
            }}
          >
            Careers At Brolichi
          </h1>

          <p
            style={{
              color: '#374151',
              fontSize: '1.05rem',
              maxWidth: 560,
              lineHeight: 1.7,
            }}
          >
            Be part of a growing enterprise. Explore current openings below.
          </p>
        </div>
      </section>

      {/* JOB LIST */}
      <section style={{ padding: '40px 0 80px' }}>
        <div className="container">

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 30,
            }}
          >
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: 800,
                color: '#111827',
              }}
            >
              Open Positions
            </h2>

            <span
              style={{
                background: '#f0fdf4',
                color: '#16a34a',
                padding: '6px 14px',
                borderRadius: 999,
                fontSize: '0.82rem',
                fontWeight: 700,
              }}
            >
              {jobs.length} Jobs Available
            </span>
          </div>

          {loading && (
            <p style={{ textAlign: 'center' }}>
              Loading jobs...
            </p>
          )}

          {error && (
            <p style={{ color: 'red', textAlign: 'center' }}>
              {error}
            </p>
          )}

          {!loading && jobs.length === 0 && (
            <p style={{ textAlign: 'center', color: '#6b7280' }}>
              No jobs available right now.
            </p>
          )}

          {!loading && jobs.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              {jobs.map((job) => (
                <div
                  key={job.id}
                  style={{
                    background: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: 12,
                    padding: '24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 20,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        marginBottom: 8,
                        color: '#111827',
                        fontWeight: 700,
                      }}
                    >
                      {job.title}
                    </h3>

                    <div
                      style={{
                        display: 'flex',
                        gap: 15,
                        flexWrap: 'wrap',
                        marginBottom: 10,
                      }}
                    >
                      <span style={{ color: '#6b7280' }}>
                        📍 {job.location}
                      </span>

                      <span style={{ color: '#6b7280' }}>
                        💼 {job.job_type}
                      </span>
                    </div>

                    {job.description && (
                      <p
                        style={{
                          color: '#6b7280',
                          maxWidth: 600,
                          lineHeight: 1.6,
                        }}
                      >
                        {job.description}
                      </p>
                    )}
                  </div>

                  <Link
                    to="/contact"
                    style={{
                      background: '#f5a623',
                      color: '#111',
                      textDecoration: 'none',
                      padding: '10px 20px',
                      borderRadius: 8,
                      fontWeight: 700,
                    }}
                  >
                    Apply Now
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Careers;