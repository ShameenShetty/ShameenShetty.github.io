import {
    Badge,
    Box,
    Button,
    Card,
    Container,
    Group,
    List,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import { Link } from 'react-router-dom';

const TECH_STACK = ['Flutter', 'Node.js', 'MySQL'];

function Cherp() {
    return (
        <Box w="100%" mih="100vh" bg="#FFFCF5" c="#1C1610" pb="6rem">
            {/* HERO HEADER */}
            <Box
                component="section"
                bg="#FFF6E0"
                pt={{ base: '2.5rem', md: '3.5rem' }}
                pb={{ base: '3.5rem', md: '5rem' }}
                px={{ base: '8%', md: '10%' }}
                style={{ borderBottom: '1px solid #F5D99B' }}
            >
                <Container size={900} p={0} m={0}>
                    <Button
                        component={Link}
                        to="/"
                        variant="subtle"
                        color="yellow"
                        size="sm"
                        px={0}
                        mb="2rem"
                        c="#C8820A"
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
                                    backgroundColor: '#F5A800',
                                    color: '#1C1610',
                                },
                            }}
                        >
                            Jan 2025 - Present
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
                        ChERP - Poultry Industry ERP
                    </Title>

                    <Text
                        fz={{ base: '1.1rem', md: '1.25rem' }}
                        lh={1.8}
                        c="#4A3F33"
                        maw={780}
                        mb="1.75rem"
                    >
                        Full-stack ERP ecosystem designed for poultry wholesalers and
                        distributors, including cloud-connected business management tools
                        and mobile sales workflows.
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
                                        color: '#C8820A',
                                        border: '1px solid #F5D99B',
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
                                borderColor: '#F5D99B',
                                boxShadow: '0 4px 16px rgba(200, 130, 10, 0.05)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#C8820A"
                            >
                                Overview
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    ChERP (Chicken ERP) is a full-stack Enterprise Resource
                                    Planning platform designed for businesses operating in the
                                    poultry industry.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    The system was built using Flutter for the frontend, NodeJS
                                    for backend services, and MySQL for centralized data
                                    management.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    The platform was designed to help wholesalers and distributors
                                    manage inventory, purchases, sales, expenses, and operational
                                    workflows through a centralized business system.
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
                                borderColor: '#F5D99B',
                                boxShadow: '0 4px 16px rgba(200, 130, 10, 0.05)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#C8820A"
                            >
                                System Architecture
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    The ChERP ecosystem consists of multiple interconnected
                                    software components communicating through centralized backend
                                    APIs.
                                </Text>
                                <List size="md" spacing="sm" c="#4A3F33" lh={1.75}>
                                    <List.Item>
                                        ERP management portal used by wholesalers and distributors
                                    </List.Item>
                                    <List.Item>
                                        NodeJS cloud backend responsible for synchronization, APIs,
                                        and centralized business logic
                                    </List.Item>
                                    <List.Item>
                                        MySQL database used for managing operational and financial
                                        data
                                    </List.Item>
                                    <List.Item>
                                        Cherp Sales mobile application used by drivers and field
                                        staff for real-time sales entry
                                    </List.Item>
                                </List>
                            </Stack>
                        </Card>

                        {/* MOBILE SALES WORKFLOW */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#F5D99B',
                                boxShadow: '0 4px 16px rgba(200, 130, 10, 0.05)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#C8820A"
                            >
                                Mobile Sales Workflow
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    One of the major additions to the platform was the Cherp Sales
                                    mobile application designed for field sales operations.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Drivers making deliveries can select customers, enter
                                    quantity, weight, pricing information, and submit sales
                                    directly from the mobile app.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Instead of recording transactions manually on paper and later
                                    entering them into the ERP system, sales data is synchronized
                                    directly to the cloud server and inserted into the centralized
                                    sales database for the corresponding company.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    This significantly reduced manual operational overhead while
                                    improving data accuracy and real-time business visibility.
                                </Text>
                            </Stack>
                        </Card>

                        {/* REAL-WORLD CHALLENGES */}
                        <Card
                            radius={18}
                            p={{ base: '1.5rem', md: '2.25rem' }}
                            withBorder
                            bg="#FFFFFF"
                            style={{
                                borderColor: '#F5D99B',
                                boxShadow: '0 4px 16px rgba(200, 130, 10, 0.05)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#C8820A"
                            >
                                Real-World Challenges
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    The poultry industry largely operates within the
                                    non-organized sector, requiring the software to adapt to real
                                    operational constraints rather than idealized workflows.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    Important considerations included offline functionality,
                                    responsive mobile workflows, usability for non-technical
                                    users, and vernacular language support for users who were not
                                    comfortable with English-based interfaces.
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
                                borderColor: '#F5D99B',
                                boxShadow: '0 4px 16px rgba(200, 130, 10, 0.05)',
                            }}
                        >
                            <Title
                                order={2}
                                fz={{ base: '1.5rem', md: '1.85rem' }}
                                lts="-0.5px"
                                mb="1rem"
                                c="#C8820A"
                            >
                                Engineering Experience
                            </Title>
                            <Stack gap="md">
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    This project provided valuable exposure to designing scalable
                                    business applications that combine frontend systems, backend
                                    APIs, database structures, and operational workflows into a
                                    unified platform.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    One of the most valuable aspects of the experience was
                                    learning how to approach software development from the
                                    perspective of business owners and end users rather than
                                    purely from a programming standpoint.
                                </Text>
                                <Text fz="1.05rem" lh={1.85} c="#4A3F33">
                                    The project strengthened my understanding of product thinking,
                                    scalability, usability, and how software systems can simplify
                                    real-world operations.
                                </Text>
                            </Stack>
                        </Card>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
}

export default Cherp;
