"use client";

import { useEffect } from "react";
import styles from "@/modules/about/AboutPage.module.css";
import type { VisionMissionDetail } from "@/modules/about/data/aboutData";

interface AboutDetailModalProps {
  detail: VisionMissionDetail | null;
  onClose: () => void;
}

export default function AboutDetailModal({
  detail,
  onClose,
}: AboutDetailModalProps) {
  useEffect(() => {
    if (!detail) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [detail, onClose]);

  const isOpen = detail !== null;

  return (
    <div
      className={`${styles.modalBackdrop} ${isOpen ? styles.isOpen : ""}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-detail-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.modalPanel}>
        <button
          type="button"
          className={styles.modalClose}
          aria-label="Tutup modal"
          onClick={onClose}
        >
          &times;
        </button>

        {detail && (
          <>
            <span className={styles.modalBadge}>{detail.badge}</span>
            <h3 id="about-detail-modal-title" className={styles.modalTitle}>
              {detail.title}
            </h3>
            <div className={styles.modalContent}>
              <p>{detail.lead}</p>
              <ul className={styles.modalList}>
                {detail.points.map((point, index) => (
                  <li key={index}>
                    {point.label && <strong>{point.label}: </strong>}
                    {point.text}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
