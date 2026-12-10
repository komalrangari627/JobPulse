import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../api/axios";
import "../sections/styles/display-company.scss";

const DisplayCompany = () => {
  const { companyId } = useParams();

  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        setLoading(true);

        const res = await API.get(`/company-detail/${companyId}`);

        console.log("Company API Response:", res.data);

        setCompany(res.data.company);
      } catch (err) {
        console.error("Company Fetch Error:", err);
        setError("Unable to load company");
      } finally {
        setLoading(false);
      }
    };

    if (companyId) {
      fetchCompany();
    }
  }, [companyId]);

  if (loading) {
    return (
      <div className="display-company">
        <h2>Loading Company...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="display-company">
        <h2>{error}</h2>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="display-company">
        <h2>Company Not Found</h2>
      </div>
    );
  }

  const companyName =
    company.name || company.companyDetails?.name || "Company Name";

  const companyLogo =
    company.logo ||
    company.companyLogo ||
    "https://via.placeholder.com/150";

  const industry =
    company.industryType ||
    company.companyDetails?.industryType ||
    "Industry Not Available";

  const bio =
    company.bio ||
    company.companyDetails?.bio ||
    "No company description available.";

  const location =
    company.location ||
    company.companyDetails?.location ||
    "Location Not Available";

  return (
    <section className="display-company">
      <div className="card">
        <div className="header">
          <img
            src={companyLogo}
            alt={companyName}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/150";
            }}
          />

          <div>
            <h1>{companyName}</h1>
            <span>{industry}</span>
          </div>
        </div>

        <div className="company-body">
          <h3>About Company</h3>
          <p>{bio}</p>

          <h3>Location</h3>
          <p>{location}</p>
        </div>
      </div>
    </section>
  );
};

export default DisplayCompany;