import { useState } from 'react';
import {
    Badge,
    Box,
    Button,
    Card,
    Container,
    Group,
    List,
    Paper,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import { Link } from 'react-router-dom';

const TECH_STACK = ['Tauri v2', 'Rust', 'React', 'TypeScript'];

const PLATFORM_RELEASES = {
    macos: {
        label: 'macOS',
        note: 'Apple Silicon installer (v1.3.0, .dmg)',
        url: 'https://github.com/ShameenShetty/mediakit/releases/download/v1.3.0/MediaKit_1.3.0_aarch64.dmg',
    },
    windows: {
        label: 'Windows',
        note: '64-bit Windows installer (v1.3.0, .msi)',
        url: 'https://github.com/ShameenShetty/mediakit/releases/download/v1.3.0/MediaKit_1.3.0_x64_en-US.msi',
    },
    linux: {
        label: 'Linux',
        note: '64-bit Linux package (v1.3.0, .deb)',
        url: 'https://github.com/ShameenShetty/mediakit/releases/download/v1.3.0/MediaKit_1.3.0_amd64.deb',
    },
};

function MediaKit() {
    const [selectedPlatform, setSelectedPlatform] = useState(null);

    const activeRelease = selectedPlatform
        ? PLATFORM_RELEASES[selectedPlatform]
        : null;

    return (
        <Box w="100%" mih="100vh" bg="#FFFCF5" c="#1C1610" pb="6rem">
            {/* HERO HEADER */}
            <Box
                component="section"
                bg="#EDF4FF"
                pt={{ base: '2.5rem', md: '3.5rem' }}
                pb={{ base: '3.5rem', md: '5rem' }}
                px={{ base: '8%', md: '10%' }}
                style={{ borderBottom: '1px solid #C5DCFF' }}
            >
                <Container size={900} p={0} m={0}>
                    <Button
                        component={Link}
                        to="/"
                        variant="subtle"
                        color="blue"
                        size="sm"
                        px={0}
                        mb="2rem"
                        c="#1D4ED8"
                        fw={600}
                    >
                        ← Back to Home
                    </Button>

                    <Group gap="sm" mb="1rem">
                        <Badge
                            variant="filled"
                            radius="md"
                            size="md"
                            fw={700}
                            lts="0.5px"
                            styles={{
                                root: {
                                    backgroundColor: '#2563EB',
                                    color: '#FFFFFF',
                                },
                            }}
                        >
                            Nov 2026 - Present
                        </Badge>
                    </Group>

                    <Title
                        order={1}
                        fz={{ base: '2.4rem', md: '3.75rem' }}
                        lh={1.1}
                        lts="-1.5px"
                        mb="1.25rem"
                        c="#1C1610"
                    >
                        MediaKit
                    </Title>

                    <Text
                        fz={{ base: '1.1rem', md: '1.25rem' }}
                        lh={1.8}
                        c="#4A3F33"
                        maw={780}
                        mb="1.75rem"
                    >
                        Cross-platform desktop GUI built with Tauri v2, Rust, React, and
                        TypeScript that bundles native media CLI utilities for format
                        conversion, batch processing, clipping, and upscaling.
                    </Text>

                    {/* TECH BADGES */}
                    <Group gap="xs" mb="1.75rem">
                        {TECH_STACK.map((tech) => (
                            <Badge
                                key={tech}
                                variant="light"
                                radius="md"
                                size="md"
                                fw={600}
                                styles={{
                                    root: {
                                        backgroundColor: '#FFFFFF',
                                        color: '#1D4ED8',
                                        border: '1px solid #BFDBFE',
                                        textTransform: 'none',
                                    },
                                }}
                            >
                                {tech}
                            </Badge>
                        ))}
                    </Group>

                    {/* PROJECT LINKS */}
                    <Group gap="sm" mb="2rem">
                        <Button
                            component="a"
                            href="https://github.com/ShameenShetty/mediakit"
                            target="_blank"
                            rel="noreferrer"
                            variant="filled"
                            radius="md"
                            size="md"
                            styles={{
                                root: {
                                    backgroundColor: '#2563EB',
                                    color: '#FFFFFF',
                                },
                            }}
                        >
                            GitHub Repository
                        </Button>

                        <Button
                            component="a"
                            href="https://github.com/ShameenShetty/mediakit/releases#release-v1.3.0"
                            target="_blank"
                            rel="noreferrer"
                            variant="outline"
                            radius="md"
                            size="md"
                            styles={{
                                root: {
                                    backgroundColor: '#FFFFFF',
                                    borderColor: '#93C5FD',
                                    color: '#1D4ED8',
                                },
                            }}
                        >
                            Release v1.3.0
                        </Button>
                    </Group>

                    {/* PLATFORM INSTALLER */}
                    <Paper
                        p={{ base: '1.25rem', md: '1.5rem' }}
                        radius={16}
                        withBorder
                        bg="#FFFFFF"
                        maw={620}
                        style={{
                            borderColor: '#BFDBFE',
                            boxShadow: '0 4px 16px rgba(37, 99, 235, 0.06)',
                        }}
                    >
                        <Text fw={600} fz="1rem" mb="0.85rem" c="#1C1610">
                            Which platform do you want to install MediaKit on?
                        </Text>

                        <Group gap="sm">
                            {Object.entries(PLATFORM_RELEASES).map(([key, platform]) => {
                                const isSelected = selectedPlatform === key;
                                return (
                                    <Button
                                        key={key}
                                        type="button"
                                        radius="md"
                                        size="sm"
                                        variant={isSelected ? 'filled' : 'light'}
                                        onClick={() => setSelectedPlatform(key)}
                                        styles={{
                                            root: isSelected
                                                ? {
                                                    backgroundColor: '#2563EB',
                                                    color: '#FFFFFF',
                                                }
                                                : {
                                                    backgroundColor: '#EFF6FF',
                                                    color: '#1D4ED8',
                                                    border: '1px solid #DBEAFE',
                                                },
                                        }}
                                    >
                                        {platform.label}
                                    </Button>
                                );
                            })}
                        </Group>

                        {activeRelease && (
                            <Box
                                mt="1.25rem"
                                pt="1rem"
                                style={{ borderTop: '1px solid #E5E7EB' }}
                            >
                                <Group justify="space-between" align="center" gap="md">
                                    <Box>
                                        <Text fz="0.9rem" c="#4A3F33">
                                            {activeRelease.note}
                                        </Text>
                                    </Box>
                                    <Button
                                        component="a"
                                        href={activeRelease.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        radius="md"
                                        size="sm"
                                        styles={{
                                            root: {
                                                backgroundColor: '#1D4ED8',
                                                color: '#FFFFFF',
                                            },
                                        }}
                                    >
                                        Download for {activeRelease.label}
                                    </Button>
                                </Group>
                            </Box>
                        )}
                    </Paper>
                </Container>
            </Box>

            {/* CASE STUDY CONTENT */}
            <Box px={{ base: '8%', md: '10%' }} pt={{ base: '2.5rem', md: '4rem' }}>
                <Container size={900} p={0} m={0}>
                    <Stack gap="2rem">
                        {/* OVERVIEW */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#DBEAFE',
                                boxShadow: '0 4px 16px rgba(37, 99, 235, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#1D4ED8"
                            >
                                Overview
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    MediaKit is a lightweight desktop media utility designed to
                                    replace repetitive command-line media pipelines with a
                                    structured graphical interface.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Instead of relying on Electron, it uses Tauri v2 and Rust for
                                    native OS integration and low memory overhead, paired with a
                                    React and TypeScript frontend.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    It bundles platform-specific sidecars for ffmpeg, ffprobe, and
                                    ImageMagick so common audio, video, and image workflows run
                                    locally without external cloud services.
                                </Text>
                            </Stack>
                        </Card>

                        {/* SYSTEM ARCHITECTURE */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#DBEAFE',
                                boxShadow: '0 4px 16px rgba(37, 99, 235, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#1D4ED8"
                            >
                                System Architecture
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    MediaKit separates UI state and job configuration from
                                    filesystem execution and bundled binary invocation.
                                </Text>
                                <List size="md" spacing="sm" c="#4A3F33" lh={1.75}>
                                    <List.Item>
                                        React and TypeScript desktop UI for selecting files,
                                        configuring output parameters, and inspecting job status
                                    </List.Item>
                                    <List.Item>
                                        Tauri v2 and Rust backend managing sidecar processes, paths,
                                        and cross-platform execution
                                    </List.Item>
                                    <List.Item>
                                        Bundled ffmpeg and ffprobe sidecars for media inspection,
                                        format conversion, clipping, audio boosting, thumbnail
                                        embedding, and upscaling
                                    </List.Item>
                                    <List.Item>
                                        Bundled ImageMagick (magick) sidecar for image processing
                                        tasks alongside video and audio workflows
                                    </List.Item>
                                </List>
                            </Stack>
                        </Card>

                        {/* BATCH PROCESSING WORKFLOW */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#DBEAFE',
                                boxShadow: '0 4px 16px rgba(37, 99, 235, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#1D4ED8"
                            >
                                Batch Processing Workflow
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    A core focus of MediaKit is handling multi-file and
                                    directory-level media operations reliably rather than forcing
                                    one-by-one manual commands.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Users can queue multiple files or target entire directories
                                    for audio and video conversions while keeping parameter
                                    presets consistent across the batch.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Running conversions locally through bundled sidecars keeps
                                    large media files on-device and avoids upload latency or
                                    file-size limits.
                                </Text>
                            </Stack>
                        </Card>

                        {/* ENGINEERING CHALLENGES */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#DBEAFE',
                                boxShadow: '0 4px 16px rgba(37, 99, 235, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#1D4ED8"
                            >
                                Engineering Challenges
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Bundling external CLI binaries across operating systems
                                    requires careful sidecar naming, executable permissions, and
                                    path resolution so release builds work outside a local
                                    development shell.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Long-running media encoding and batch queues also require
                                    responsive UI state updates and clear error reporting when
                                    underlying tools reject malformed inputs or unsupported codec
                                    combinations.
                                </Text>
                            </Stack>
                        </Card>

                        {/* ENGINEERING EXPERIENCE */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#DBEAFE',
                                boxShadow: '0 4px 16px rgba(37, 99, 235, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#1D4ED8"
                            >
                                Engineering Experience
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Building MediaKit reinforced how to wrap capable command-line
                                    engines in a focused desktop interface without hiding the
                                    underlying media options power users care about.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Working with Tauri v2, Rust, and native sidecars highlighted
                                    the trade-offs of desktop packaging, cross-platform binary
                                    distribution, and local resource usage.
                                </Text>
                            </Stack>
                        </Card>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
}

export default MediaKit;
