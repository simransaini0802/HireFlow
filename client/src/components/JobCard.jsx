const JobCard = ({ job }) => {
  return (
    <div className="job-card">
      <h2>{job.title}</h2>
      <h4>{job.company}</h4>
      <p>{job.location}</p>
      <p>{job.description}</p>
    </div>
  );
};

export default JobCard;