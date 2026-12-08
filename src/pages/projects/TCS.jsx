import {
    Badge,
    Box,
    Button,
    Card,
    Container,
    Group,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import { Link } from 'react-router-dom';

const TECH_STACK = ['Flutter', 'Node.js', 'MySQL', 'SQLite'];

function TCS() {
    return (
        <Box w="100%" mih="100vh" bg="#FFFCF5" c="#1C1610" pb="6rem">
            {/* HERO HEADER */}
            <Box
                component="section"
                bg="#FDECEA"
                pt={{ base: '2.5rem', md: '3.5rem' }}
                pb={{ base: '3.5rem', md: '5rem' }}
                px={{ base: '8%', md: '10%' }}
                style={{ borderBottom: '1px solid #FADBD8' }}
            >
                <Container size={900} p={0} m={0}>
                    <Button
                        component={Link}
                        to="/"
                        variant="subtle"
                        color="red"
                        size="sm"
                        px={0}
                        mb="2rem"
                        c="#962D22"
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
                                    backgroundColor: '#C0392B',
                                    color: '#FFFFFF',
                                },
                            }}
                        >
                            Oct 2025 - Present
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
                        TCS - Ticket Collection System
                    </Title>

                    <Text
                        fz={{ base: '1.1rem', md: '1.25rem' }}
                        lh={1.8}
                        c="#4A3F33"
                        maw={780}
                        mb="1.75rem"
                    >
                        Large-scale offline-first ticketing ecosystem designed to modernize
                        and replace traditional ETM hardware used by bus operators.
                    </Text>

                    <Group gap="xs">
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
                                        color: '#962D22',
                                        border: '1px solid #F5B7B1',
                                        textTransform: 'none',
                                    },
                                }}
                            >
                                {tech}
                            </Badge>
                        ))}
                    </Group>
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
                                borderColor: '#FADBD8',
                                boxShadow: '0 4px 16px rgba(192, 57, 43, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#962D22"
                            >
                                Overview
                            </Title>
                            <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                The project consisted of multiple interconnected systems
                                including a mobile ticketing application, centralized cloud
                                infrastructure, and desktop-based depot management software.
                            </Text>
                        </Card>

                        {/* MOBILE TICKETING SYSTEM */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#FADBD8',
                                boxShadow: '0 4px 16px rgba(192, 57, 43, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#962D22"
                            >
                                Mobile Ticketing System
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    The mobile application used an offline-first architecture
                                    powered by SQLite local storage, allowing conductors to
                                    continue operations even without internet connectivity.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Features included ticket generation, GPS tracking,
                                    transaction storage, synchronization workflows, and Bluetooth
                                    printer integration.
                                </Text>
                            </Stack>
                        </Card>

                        {/* SCALABILITY */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#FADBD8',
                                boxShadow: '0 4px 16px rgba(192, 57, 43, 0.04)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#962D22"
                            >
                                Scalability
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    A few hundred mobile devices synchronized operational data
                                    with a centralized NodeJS cloud server in real time.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    This provided practical experience working with distributed
                                    systems, synchronization-heavy architectures, backend APIs,
                                    and operational datasets at scale.
                                </Text>
                            </Stack>
                        </Card>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
}

export default TCS;
