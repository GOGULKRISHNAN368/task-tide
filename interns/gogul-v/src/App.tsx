import {
  Avatar,
  Badge,
  Button,
  Card,
  Group,
  NavLink,
  Paper,
  Stack,
  Text,
} from '@mantine/core'
import { AppLayout } from './components/layout/AppLayout'
import { PageHeader } from './components/layout/PageHeader'
import styles from './App.module.css'

const navigationItems = ['Dashboard', 'Tasks', 'Board', 'People']

function TemporarySidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.brand}>
        <span aria-hidden="true" className={styles.brandMark}>
          T
        </span>
        <span>TaskTide</span>
      </div>

      <nav aria-label="Preview navigation" className={styles.navList}>
        {navigationItems.map((item) => (
          <NavLink
            active={item === 'Dashboard'}
            className={styles.navLink}
            href="#"
            key={item}
            label={item}
          />
        ))}
      </nav>

      <Paper className={styles.account} p="sm">
        <Group wrap="nowrap">
          <Avatar className={styles.avatar} radius="xl">
            GV
          </Avatar>
          <Stack gap={0}>
            <Text className={styles.taskTitle}>Gogul V</Text>
            <Text className={styles.bodyText}>Frontend intern</Text>
          </Stack>
        </Group>
      </Paper>
    </div>
  )
}

function App() {
  return (
    <AppLayout sidebar={<TemporarySidebar />}>
      <div className={styles.content}>
        <PageHeader
          actions={
            <Group gap="xs">
              <Button className={styles.primaryButton}>Create task</Button>
              <Button className={styles.primaryButton} variant="outline">
                View tasks
              </Button>
            </Group>
          }
          description="A temporary page that demonstrates the shared application layout."
          title="Dashboard preview"
        />

        <div className={styles.previewGrid}>
          <Card className={styles.card} padding="lg">
            <PageHeader order={2} title="Upcoming tasks" />
            <Text className={styles.bodyText}>
              This header intentionally uses only the required title prop.
            </Text>
          </Card>

          <Card className={styles.card} padding="lg">
            <Stack gap="md">
              <Text className={styles.taskTitle}>Layout composition</Text>
              <Text className={styles.bodyText}>
                The page provides content while AppLayout owns the shell.
              </Text>
              <Group gap="xs">
                <Badge
                  className={`${styles.badge} ${styles.statusProgress}`}
                  variant="outline"
                >
                  In Progress
                </Badge>
                <Badge
                  className={`${styles.badge} ${styles.priorityHigh}`}
                  variant="outline"
                >
                  High priority
                </Badge>
              </Group>
            </Stack>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

export default App
