import { useJobs } from "../context/JobContext";

const JobListPage = () => {
  const { jobs, loading } = useJobs();

  if (loading) return <p>Loading jobs...</p>;
  return (
    <div>
      {jobs.map((job) => (
        <p key={job.id}>{job.title}</p>
      ))}
    </div>
  );
};