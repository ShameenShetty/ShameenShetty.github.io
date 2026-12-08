import {
    Box,
    Button,
    Card,
    Container,
    Group,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import ProjectCard from '../components/ProjectCard';
import classes from './Home.module.css';

const SKILLS = [
    {
        category: 'Languages',
        items: 'C++, Dart, JavaScript/TypeScript, Python',
    },
    {
        category: 'Frontend',
        items: 'Flutter, React, HTML, CSS',
    },
    {
        category: 'Backend',
        items: 'Node.js, REST APIs',
    },
    {
        category: 'Database',
        items: 'MySQL, SQLite',
    },
];

function Home() {
    return (
        <Box w="100%" bg="#FFFCF5" c="#1C1610">
            {/* HERO */}
            <Box
                component="section"
                mih="92vh"
                py={{ base: '4rem', md: 0 }}
                px={{ base: '8%', md: '10%' }}
                style={{ display: 'flex', alignItems: 'center' }}
            >
                <Container size={900} p={0} m={0}>
                    <Text
                        c="#C0392B"
                        fz="1rem"
                        fw={700}
                        lts="1px"
                        tt="uppercase"
                        mb="1rem"
                    >
                        Full-Stack & Flutter Developer
                    </Text>

                    <Title
                        order={1}
                        fz={{ base: '3.8rem', md: '5.5rem' }}
                        lh={1.02}
                        lts="-3px"
                        mb="1.5rem"
                    >
                        Shameen Shetty
                    </Title>

                    <Text
                        fz={{ base: '1.1rem', md: '1.3rem' }}
                        lh={1.9}
                        c="#4A3F33"
                        maw={750}
                        mb="2.5rem"
                    >
                        Building production-grade systems in ERP, Fintech, Logistics, and
                        Offline-First distributed architectures.
                    </Text>

                    <Group gap="1rem" wrap="wrap">
                        <Button
                            component="a"
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            variant="default"
                            size="lg"
                            radius={12}
                            className={classes.heroButton}
                        >
                            GitHub
                        </Button>

                        <Button
                            component="a"
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            variant="default"
                            size="lg"
                            radius={12}
                            className={classes.heroButton}
                        >
                            LinkedIn
                        </Button>

                        <Button
                            component="a"
                            href="/resume.pdf"
                            variant="default"
                            size="lg"
                            radius={12}
                            className={classes.heroButton}
                        >
                            Resume
                        </Button>
                    </Group>
                </Container>
            </Box>

            {/* ABOUT */}
            <Box
                component="section"
                bg="#FFF6E0"
                py={{ base: '4rem', md: '5rem' }}
                px={{ base: '8%', md: '10%' }}
            >
                <Title
                    order={2}
                    fz={{ base: '2rem', md: '2.5rem' }}
                    lts="-1px"
                    mb="2rem"
                >
                    About Me
                </Title>

                <Stack gap="lg" maw={850} c="#4A3F33" fz="1.1rem" lh={1.9}>
                    <Text fz="inherit" lh="inherit">
                        I build scalable full-stack and mobile applications with a focus on
                        offline-first systems, synchronization-heavy architectures, and
                        production-ready engineering.
                    </Text>

                    <Text fz="inherit" lh="inherit">
                        I enjoy understanding how real-world operational problems translate
                        into software systems and choosing technologies based on the
                        requirements of the project rather than relying on a single stack
                        for every use case.
                    </Text>

                    <Text fz="inherit" lh="inherit">
                        My interests include distributed systems, scalable backend
                        architectures, databases, synchronization workflows, and exploring
                        tools specialized for different domains such as PostgreSQL,
                        TimescaleDB for time-series data, React-based web platforms for
                        SEO-focused applications, and Flutter with SQLite for responsive
                        offline-first mobile systems that continue functioning reliably even
                        with poor or unstable internet connectivity.
                    </Text>
                </Stack>
            </Box>

            {/* SKILLS */}
            <Box
                component="section"
                py={{ base: '4rem', md: '5rem' }}
                px={{ base: '8%', md: '10%' }}
            >
                <Title
                    order={2}
                    fz={{ base: '2rem', md: '2.5rem' }}
                    lts="-1px"
                    mb="2rem"
                >
                    Skills
                </Title>

                <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="1.5rem">
                    {SKILLS.map((skill) => (
                        <Card
                            key={skill.category}
                            radius={18}
                            p="2rem"
                            withBorder
                            className={classes.card}
                        >
                            <Title order={3} fz="1.15rem" fw={700} mb="0.9rem">
                                {skill.category}
                            </Title>
                            <Text c="#4A3F33" lh={1.8} fz="0.98rem">
                                {skill.items}
                            </Text>
                        </Card>
                    ))}
                </SimpleGrid>
            </Box>

            {/* PROJECTS */}
            <Box
                component="section"
                bg="#FFF6E0"
                py={{ base: '4rem', md: '5rem' }}
                px={{ base: '8%', md: '10%' }}
            >
                <Title
                    order={2}
                    fz={{ base: '2rem', md: '2.5rem' }}
                    lts="-1px"
                    mb="2rem"
                >
                    Projects
                </Title>

                <SimpleGrid cols={{ base: 1, md: 3 }} spacing="1.5rem">
                    <ProjectCard
                        title="TCS - Ticket Collection System"
                        accent='red'
                        summary="Offline-first distributed ticketing ecosystem involving mobile devices, cloud synchronization, and depot management software."
                        components={[
                            'Mobile Ticketing Application',
                            'Cloud Synchronization Server',
                            'Depot Manager Desktop Software',
                        ]}
                        technologies={['Flutter', 'Node.js', 'MySQL', 'SQLite']}
                        tags={['Offline-First', 'Distributed System', 'Real-Time Sync']}
                        link="/projects/tcs"
                    />

                    <ProjectCard
                        title="ChERP - Poultry ERP"
                        accent='yellow'
                        summary="ERP ecosystem for poultry inventory, trade management, and sales synchronization."
                        components={[
                            'ERP Web Application',
                            'Sales Mobile App',
                            'Cloud Backend Server',
                        ]}
                        technologies={['Flutter', 'Node.js', 'MySQL']}
                        tags={['ERP', 'Business Management', 'Offline Support']}
                        link="/projects/cherp"
                    />

                    <ProjectCard
                        title="MediaKit - Desktop Media Utility"
                        accent='blue'
                        summary="Cross-platform desktop GUI bundling native CLI media tools for format conversion, batch processing, clipping, and upscaling."
                        components={[
                            'Tauri v2 Desktop GUI',
                            'FFmpeg & FFprobe Sidecars',
                            'Batch Media Processing Pipeline',
                        ]}
                        technologies={['Tauri', 'Rust', 'React', 'TypeScript']}
                        tags={['Desktop App', 'Media Processing', 'Batch Workflows']}
                        link="/projects/media-kit"
                    />
                </SimpleGrid>
            </Box>
        </Box>
    );
}

export default Home;
