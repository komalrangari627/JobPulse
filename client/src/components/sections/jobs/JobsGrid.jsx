import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../styles/job-grid.scss";

const JobsGrid = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "https://curly-giggle-r4x5v59prv4pc99q-5012.app.github.dev/api/jobs"
      );

      console.log("Jobs API:", res.data);

      setJobs(res.data.jobs || []);
    } catch (error) {
      console.error("Jobs Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading Jobs...</h2>;
  }

  if (jobs.length === 0) {
    return <h2>No Jobs Available</h2>;
  }

  return (
    <div className="jobs-grid">
      {jobs.map((job) => (
        <div
          key={job._id}
          className="job-card"
          onClick={() => navigate(`/job/${job._id}`)}
        >
          <img
            src={
              job.company?.logo ||
              "https://via.placeholder.com/100"
            }
            alt={job.company?.name}
          />

          <div className="job-info">
            <h3>{job.title}</h3>

            <p>
              <strong>Company:</strong>{" "}
              {job.company?.name || "Unknown Company"}
            </p>

            <p>
              <strong>Location:</strong> {job.location}
            </p>

            <p>
              <strong>Salary:</strong> {job.salary}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobsGrid;