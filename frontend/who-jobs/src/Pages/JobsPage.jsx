import React, { useEffect, useState } from "react";
import JobCardList from "../Components/jobs/JobCardList";
import Pagination from "../Components/jobs/Pagination";
import ProfileCard from "../Components/profile/ProfileCard";
import CreateJobModal from "../Components/jobs/CreateJobModal";
import { jobService } from "../Services/job.service";
import { useAuthStore } from "../Components/stores/useAuthStore";
import { usePostulatedJobs } from "../Hooks/usePostulatedJobs";
import { showErrorToast } from "../Components/AppToaster";

const ROLE_PERMITIDOS = [1, 2, 3];

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMobileProfile, setShowMobileProfile] = useState(false);
  const { appliedJobsMap, markApplied, removeApplication } = usePostulatedJobs();
  const user = useAuthStore((state) => state.user);

  const fetchJobs = async (page = 1) => {
    try {
      const response = await jobService.getJobs(page);
      setJobs(response.items);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(currentPage);
  }, [currentPage]);

  const handleJobCreated = () => {
    setCurrentPage(1);
    fetchJobs(1);
  };

  const handleDeleteJob = async (id) => {
    try {
      await jobService.remove(id);
      setJobs((prev) => prev.filter((job) => job.id !== id));
    } catch (error) {
      showErrorToast("No se pudo eliminar la publicación. Intentá de nuevo.");
    }
  };

  return (
    <main className="min-h-screen bg-brand-bg py-4 sm:py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-3 sm:px-6 lg:flex-row">

        {/* Perfil: colapsable en mobile, fijo en desktop */}
        <div className="lg:hidden">
          <button
            onClick={() => setShowMobileProfile((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-xl border border-brand-border bg-brand-card px-4 py-3 text-sm font-semibold text-brand-title shadow-sm"
          >
            Mi perfil
            <span className="text-brand-muted">{showMobileProfile ? "▲" : "▼"}</span>
          </button>
          {showMobileProfile && (
            <div className="mt-3">
              <ProfileCard />
            </div>
          )}
        </div>

        <div className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-8">
            <ProfileCard />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-bold text-brand-title sm:text-3xl">
              Ofertas de trabajo
            </h1>
            {ROLE_PERMITIDOS.includes(user?.role) && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="rounded-lg bg-brand-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-title"
              >
                + Crear publicación
              </button>
            )}
          </div>

          <JobCardList
            jobs={jobs}
            loading={loading}
            onDelete={handleDeleteJob}
            appliedJobsMap={appliedJobsMap}
            onApplied={markApplied}
            onUnapplied={removeApplication}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>

      </div>

      {showCreateModal && (
        <CreateJobModal
          onClose={() => setShowCreateModal(false)}
          onCreated={handleJobCreated}
        />
      )}
    </main>
  );
};

export default JobsPage;