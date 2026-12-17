// src/app/projects/[[...slug]]/ProjectCard.tsx
import { m } from 'framer-motion';
import Image from 'next/image';
import { Project } from './types';
import styles from '@/app/projects/[[...slug]]/styles/ProjectCard.module.css';
import { useTheme } from '@/context/ThemeContext';
import { urlFor } from '@/sanity/lib/image';

interface ProjectCardProps {
  project: Project;
  index: number;
  isDetailLoading: boolean;
  isSelected: boolean;
  onExplore: (slug: string) => void;
}

export const ProjectCard = ({
  project,
  index,
  isDetailLoading,
  isSelected,
  onExplore,
}: ProjectCardProps) => {
  const { theme, mounted } = useTheme();
  const isDark = theme === 'dark';

  const statusLabels = {
    ongoing: 'Ongoing',
    completed: 'Completed',
    concept: 'Idea',
  };

  const coverSrc = project.coverImage?.asset?.url
    ? urlFor(project.coverImage).width(640).height(360).fit('crop').quality(80).url()
    : null;

  return (
    <m.div
      layout="position"
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{
        duration: 0.4,
        delay: Math.min(index, 8) * 0.05,
        ease: 'easeOut',
      }}
      className={styles.projectCard}
    >
      <m.div
        className={styles.visualEffect}
        animate={
          mounted
            ? {
                backgroundColor: isDark ? '#190b61' : '#ff85e5',
                scale: isDark ? 0.85 : 1,
                x: isDark ? 120 : -60,
              }
            : {}
        }
        transition={{ duration: 0.8 }}
      />

      {coverSrc && (
        <div className={styles.imageWrapper}>
          <Image
            src={coverSrc}
            alt={project.coverImage.alt || project.title}
            fill
            priority={index < 3}
            sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.cardImage}
          />
        </div>
      )}

      <div className={styles.cardInfo}>
        <div className={styles.cardHeader}>
          <span className={styles.statusBadge}>
            {statusLabels[project.projectStatus as keyof typeof statusLabels] || project.projectStatus}
          </span>

          <div className={styles.cardCategoryList}>
            {project.mainCategory && (
              <span className={styles.miniTag}>
                #{project.mainCategory.title}
              </span>
            )}

            {project.categories?.map((cat) => (
              <span key={cat.slug} className={styles.miniTag}>
                #{cat.title}
              </span>
            ))}
          </div>

          <h3 className={styles.cardTitle}>{project.title}</h3>
        </div>

        <button
          className={styles.detailButton}
          onClick={() => onExplore(project.slug)}
          disabled={isDetailLoading && isSelected}
        >
          {isDetailLoading && isSelected ? 'Opening...' : 'See more details'}{' '}
          <span>→</span>
        </button>
      </div>
    </m.div>
  );
};