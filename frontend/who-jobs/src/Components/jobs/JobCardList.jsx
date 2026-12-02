import React from "react";
import JobCard from "./JobCard";

const JobCardList = ({ jobs, loading, onDelete, appliedJobsMap, onApplied, onUnapplied }) => {
  if (!jobs || jobs.length === 0) {
    if (loading) return null;

    return (
      <div className="mx-auto w-full max-w-5xl p-3 sm:p-6">
        <div className="rounded-2xl border border-brand-border bg-brand-card p-8 text-center shadow-sm">
          <p className="text-lg font-semibold text-brand-title">
            Todavía no hay ofertas publicadas
          </p>
          <p className="mt-1 text-sm text-brand-muted">
            Cuando se publique una oferta nueva, la vas a ver acá.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-3 sm:gap-5 sm:p-6">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onDelete={onDelete}
          appliedJobsMap={appliedJobsMap}
          onApplied={onApplied}
          onUnapplied={onUnapplied}
        />
      ))}
    </div>
  );
};

export default JobCardList;