"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import AdminModal from "@/components/Admin/ui/AdminModal";
import type { Project } from "@/modules/admin/types";
import { getMockAdminData } from "../data/mockData";
import "./style.css";

type ProjectFormState = {
  talentId: number;
  title: string;
  description: string;
  link: string;
  image: string;
};

export default function DashboardProjectPage() {
  const { projects: initialProjects, talents } = getMockAdminData();

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editForm, setEditForm] = useState<ProjectFormState>({
    talentId: talents[0]?.id ?? 0,
    title: "",
    description: "",
    link: "",
    image: "",
  });

  const [deletingProject, setDeletingProject] = useState<Project | null>(null);

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setEditForm({
      talentId: project.talentId,
      title: project.title,
      description: project.description,
      link: project.link,
      image: project.image,
    });
  };

  const handleEditSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingProject) return;

    setProjects((prev) =>
      prev.map((item) =>
        item.id === editingProject.id
          ? {
              ...item,
              talentId: editForm.talentId,
              title: editForm.title.trim(),
              description: editForm.description.trim(),
              link: editForm.link.trim(),
              image: editForm.image.trim(),
            }
          : item
      )
    );
    setEditingProject(null);
  };

  const handleDelete = (project: Project) => {
    setDeletingProject(project);
  };

  const confirmDelete = () => {
    if (!deletingProject) return;

    setProjects((prev) =>
      prev.filter((item) => item.id !== deletingProject.id)
    );
    if (editingProject?.id === deletingProject.id) {
      setEditingProject(null);
    }
    setDeletingProject(null);
  };

  return (
    <>
      <div className="project-table-wrapper">
        <table className="project-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Talent Name</th>
              <th>Project Name</th>
              <th>Project Description</th>
              <th>Project Image</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-gray-500">
                  Belum ada data project.
                </td>
              </tr>
            ) : (
              projects.map((project, index) => {
                const talentName =
                  talents.find((t) => t.id === project.talentId)?.name ?? "-";

                return (
                  <tr key={project.id}>
                    <td>{index + 1}</td>
                    <td>{talentName}</td>
                    <td className="project-table-title">{project.title}</td>
                    <td>{project.description}</td>
                    <td>
                      {project.image ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewImage({
                              src: project.image,
                              title: project.title,
                            })
                          }
                          className="cursor-pointer transition-opacity hover:opacity-80"
                          title="Klik untuk memperbesar"
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            width={96}
                            height={56}
                            className="project-table-image"
                          />
                        </button>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      <div className="project-table-actions">
                        <button
                          type="button"
                          onClick={() => handleEdit(project)}
                          className="project-btn project-btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(project)}
                          className="project-btn project-btn-delete"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Preview Gambar */}
      <AdminModal
        isOpen={previewImage !== null}
        onClose={() => setPreviewImage(null)}
        title={previewImage?.title ?? "Image Preview"}
        maxWidth="max-w-3xl"
      >
        {previewImage && (
          <Image
            src={previewImage.src}
            alt={previewImage.title}
            width={1200}
            height={800}
            className="w-full max-h-[70vh] object-contain rounded-lg"
          />
        )}
      </AdminModal>

      {/* Modal Edit Project */}
      <AdminModal
        isOpen={editingProject !== null}
        onClose={() => setEditingProject(null)}
        title="Edit Project"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Talent Name
            </label>
            <select
              value={editForm.talentId}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  talentId: Number(e.target.value),
                }))
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red focus:outline-none"
              required
            >
              {talents.map((talent) => (
                <option key={talent.id} value={talent.id}>
                  {talent.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Project Name
            </label>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) =>
                setEditForm((prev) => ({ ...prev, title: e.target.value }))
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Project Description
            </label>
            <textarea
              rows={3}
              value={editForm.description}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Project Link
            </label>
            <input
              type="url"
              value={editForm.link}
              onChange={(e) =>
                setEditForm((prev) => ({ ...prev, link: e.target.value }))
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Project Image Path
            </label>
            <input
              type="text"
              value={editForm.image}
              onChange={(e) =>
                setEditForm((prev) => ({ ...prev, image: e.target.value }))
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditingProject(null)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-red px-4 py-2 text-sm font-semibold text-white hover:bg-red/90"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Modal Konfirmasi Delete */}
      <AdminModal
        isOpen={deletingProject !== null}
        onClose={() => setDeletingProject(null)}
        title="Hapus Project"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Apakah kamu yakin ingin menghapus project{" "}
            <span className="font-semibold text-gray-900">
              {deletingProject?.title}
            </span>
            ? Tindakan ini tidak dapat dibatalkan.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeletingProject(null)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={confirmDelete}
              className="rounded-lg bg-red px-4 py-2 text-sm font-semibold text-white hover:bg-red/90"
            >
              Hapus
            </button>
          </div>
        </div>
      </AdminModal>
    </>
  );
}
