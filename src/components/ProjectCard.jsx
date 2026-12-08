import { Badge, Box, Card, Group, List, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';
import classes from './ProjectCard.module.css';

const ACCENT_STYLES = {
    red: {
        bar: '#C0392B',
        tagBg: '#FDECEA',
        tagText: '#962D22',
    },
    yellow: {
        bar: '#F5A800',
        tagBg: '#FFF6E0',
        tagText: '#C8820A',
    },
    blue: {
        bar: '#2563EB',
        tagBg: '#EDF4FF',
        tagText: '#1D4ED8',
    },
};

function ProjectCard({
    title,
    summary,
    components,
    technologies,
    tags,
    link,
    accent = 'yellow',
}) {
    const themeAccent = ACCENT_STYLES[accent] || ACCENT_STYLES.yellow;

    return (
        <Card
            component={Link}
            to={link}
            radius={18}
            p="2rem"
            withBorder
            td="none"
            c="#1C1610"
            className={`${classes.card} ${classes[accent] || ''}`}
            style={{ position: 'relative' }}
        >
            {/* Subtle Top Accent Bar */}
            <Box
                pos="absolute"
                top={0}
                left={0}
                right={0}
                h={4}
                bg={themeAccent.bar}
            />

            <Stack gap="lg" h="100%" justify="space-between">
                <Stack gap="md">
                    {/* Header */}
                    <Box>
                        <Title order={3} fz="1.25rem" fw={700} mb="0.5rem" c="#1C1610">
                            {title}
                        </Title>
                        <Text fz="0.98rem" lh={1.7} c="#4A3F33">
                            {summary}
                        </Text>
                    </Box>

                    {/* Components List */}
                    <Box>
                        <Text
                            fz="0.75rem"
                            fw={700}
                            tt="uppercase"
                            lts="0.8px"
                            c="#8A7B68"
                            mb="0.4rem"
                        >
                            Components
                        </Text>
                        <List size="sm" spacing={4} c="#4A3F33">
                            {components.map((component, index) => (
                                <List.Item key={index}>{component}</List.Item>
                            ))}
                        </List>
                    </Box>
                </Stack>

                {/* Badges */}
                <Stack gap="sm">
                    {/* Technologies (Consistent Warm Amber Pills) */}
                    <Group gap="xs">
                        {technologies.map((tech, index) => (
                            <Badge
                                key={index}
                                variant="light"
                                radius="md"
                                size="md"
                                fw={600}
                                styles={{
                                    root: {
                                        backgroundColor: '#FFFDF8',
                                        color: '#4A3F33',
                                        border: '1px solid #E5D9C0',
                                        textTransform: 'none',
                                    },
                                }}
                            >
                                {tech}
                            </Badge>
                        ))}
                    </Group>

                    {/* Tags (Project-Specific Theme Pills) */}
                    <Group gap="xs">
                        {tags.map((tag, index) => (
                            <Badge
                                key={index}
                                variant="light"
                                radius="xl"
                                size="sm"
                                fw={600}
                                styles={{
                                    root: {
                                        backgroundColor: themeAccent.tagBg,
                                        color: themeAccent.tagText,
                                        textTransform: 'none',
                                    },
                                }}
                            >
                                {tag}
                            </Badge>
                        ))}
                    </Group>
                </Stack>
            </Stack>
        </Card>
    );
}

export default ProjectCard;
