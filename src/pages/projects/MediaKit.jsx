import { useState } from 'react'

const PLATFORM_RELEASES = {
    macos: {
        label: 'macOS',
        note: 'Apple Silicon installer (v1.3.0, .dmg)',
        url: 'https://github.com/ShameenShetty/mediakit/releases/download/v1.3.0/MediaKit_1.3.0_aarch64.dmg'
    },
    windows: {
        label: 'Windows',
        note: '64-bit Windows installer (v1.3.0, .msi)',
        url: 'https://github.com/ShameenShetty/mediakit/releases/download/v1.3.0/MediaKit_1.3.0_x64_en-US.msi'
    },
    linux: {
        label: 'Linux',
        note: '64-bit Linux package (v1.3.0, .deb)',
        url: 'https://github.com/ShameenShetty/mediakit/releases/download/v1.3.0/MediaKit_1.3.0_amd64.deb'
    }
}

function MediaKit() {
    const [selectedPlatform, setSelectedPlatform] = useState(null)

    const activeRelease = selectedPlatform
        ? PLATFORM_RELEASES[selectedPlatform]
        : null

    return (
        <div className="project-page">

            {/* HERO */}

            <section className="project-hero">

                <p className="project-date">
                    Nov 2026 - Present
                </p>

                <h1>
                    MediaKit
                </h1>

                <p className="project-intro">
                    Cross-platform desktop GUI built with
                    Tauri v2, Rust, React, and TypeScript
                    that bundles native media CLI utilities
                    for format conversion, batch processing,
                    clipping, and upscaling.
                </p>

                <div className="project-links">

                    <a
                        href="https://github.com/ShameenShetty/mediakit"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub Repository
                    </a>

                    <a
                        href="https://github.com/ShameenShetty/mediakit/releases#release-v1.3.0"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Release v1.3.0
                    </a>

                </div>

                <div className="platform-installer">

                    <p>
                        Which platform do you want to install
                        MediaKit on?
                    </p>

                    <div className="platform-buttons">

                        <button
                            type="button"
                            onClick={() => setSelectedPlatform('macos')}
                        >
                            macOS
                        </button>

                        <button
                            type="button"
                            onClick={() => setSelectedPlatform('windows')}
                        >
                            Windows
                        </button>

                        <button
                            type="button"
                            onClick={() => setSelectedPlatform('linux')}
                        >
                            Linux
                        </button>

                    </div>

                    {activeRelease && (
                        <div className="platform-download">

                            <a
                                href={activeRelease.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Download for {activeRelease.label}
                            </a>

                            <p className="platform-note">
                                {activeRelease.note}
                            </p>

                        </div>
                    )}

                </div>

            </section>

            {/* OVERVIEW */}

            <section className="section">

                <h2>
                    Overview
                </h2>

                <p>
                    MediaKit is a lightweight desktop media
                    utility designed to replace repetitive
                    command-line media pipelines with a
                    structured graphical interface.
                </p>

                <p>
                    Instead of relying on Electron, it uses
                    Tauri v2 and Rust for native OS integration
                    and low memory overhead, paired with a
                    React and TypeScript frontend.
                </p>

                <p>
                    It bundles platform-specific sidecars for
                    ffmpeg, ffprobe, and ImageMagick so common
                    audio, video, and image workflows run
                    locally without external cloud services.
                </p>

            </section>

            {/* SYSTEM ARCHITECTURE */}

            <section className="section">

                <h2>
                    System Architecture
                </h2>

                <p>
                    MediaKit separates UI state and job
                    configuration from filesystem execution
                    and bundled binary invocation.
                </p>

                <ul className="project-list">

                    <li>
                        React and TypeScript desktop UI for
                        selecting files, configuring output
                        parameters, and inspecting job status
                    </li>

                    <li>
                        Tauri v2 and Rust backend managing
                        sidecar processes, paths, and
                        cross-platform execution
                    </li>

                    <li>
                        Bundled ffmpeg and ffprobe sidecars
                        for media inspection, format
                        conversion, clipping, audio boosting,
                        thumbnail embedding, and upscaling
                    </li>

                    <li>
                        Bundled ImageMagick (magick) sidecar
                        for image processing tasks alongside
                        video and audio workflows
                    </li>

                </ul>

            </section>

            {/* BATCH PROCESSING WORKFLOW */}

            <section className="section">

                <h2>
                    Batch Processing Workflow
                </h2>

                <p>
                    A core focus of MediaKit is handling
                    multi-file and directory-level media
                    operations reliably rather than forcing
                    one-by-one manual commands.
                </p>

                <p>
                    Users can queue multiple files or target
                    entire directories for audio and video
                    conversions while keeping parameter
                    presets consistent across the batch.
                </p>

                <p>
                    Running conversions locally through
                    bundled sidecars keeps large media files
                    on-device and avoids upload latency or
                    file-size limits.
                </p>

            </section>

            {/* ENGINEERING CHALLENGES */}

            <section className="section">

                <h2>
                    Engineering Challenges
                </h2>

                <p>
                    Bundling external CLI binaries across
                    operating systems requires careful sidecar
                    naming, executable permissions, and
                    path resolution so release builds work
                    outside a local development shell.
                </p>

                <p>
                    Long-running media encoding and batch
                    queues also require responsive UI state
                    updates and clear error reporting when
                    underlying tools reject malformed inputs
                    or unsupported codec combinations.
                </p>

            </section>

            {/* ENGINEERING EXPERIENCE */}

            <section className="section">

                <h2>
                    Engineering Experience
                </h2>

                <p>
                    Building MediaKit reinforced how to wrap
                    capable command-line engines in a focused
                    desktop interface without hiding the
                    underlying media options power users care
                    about.
                </p>

                <p>
                    Working with Tauri v2, Rust, and native
                    sidecars highlighted the trade-offs of
                    desktop packaging, cross-platform binary
                    distribution, and local resource usage.
                </p>

            </section>

        </div>
    )
}

export default MediaKit