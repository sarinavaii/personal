"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";

import type { Project } from "@core/data/PROJECTS";

// The lightbox is only needed after a click, so keep it out of the initial bundle.
const ProjectGallery = dynamic(() => import("@ui/ProjectGallery"), { ssr: false });

type Props = {
    project: Project;
};

/**
 * Clickable screenshot grid for the project details page: clicking a screenshot
 * opens the shared lightbox at that position.
 */
const ProjectScreenshots = ({ project }: Props) => {
    const [opened, setOpened] = useState(false);
    const [index, setIndex] = useState(0);

    const slides = project.gallery.map((src, galleryIndex) => ({
        src,
        alt: `${project.title} screenshot ${galleryIndex + 1}`,
    }));

    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((src, galleryIndex) => (
                    <button
                        key={src}
                        type="button"
                        onClick={() => {
                            setIndex(galleryIndex);
                            setOpened(true);
                        }}
                        aria-label={`${project.title} screenshot ${galleryIndex + 1}`}
                        className="group block overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
                    >
                        <Image
                            src={src}
                            alt={`${project.title} screenshot ${galleryIndex + 1}`}
                            width={1600}
                            height={1000}
                            sizes="(min-width: 768px) 640px, 100vw"
                            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                    </button>
                ))}
            </div>

            {opened ? (
                <ProjectGallery
                    index={index}
                    slides={slides}
                    onClose={() => setOpened(false)}
                    onIndexChange={setIndex}
                />
            ) : null}
        </>
    );
};

export default ProjectScreenshots;
