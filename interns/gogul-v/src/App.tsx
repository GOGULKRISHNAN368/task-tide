import {
  AppShell,
  Avatar,
  Badge,
  Button,
  Card,
  Group,
  NavLink,
  Paper,
  Progress,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import styles from './App.module.css'

const navigationItems = ['Dashboard', 'Tasks', 'Board', 'People']

const stats = [
  { label: 'Total tasks', value: '24' },
  { label: 'In progress', value: '08' },
  { label: 'Completed', value: '12' },
  { label: 'Overdue', value: '04' },
]

const statusSamples = [
  { label: 'Todo', className: styles.statusTodo },
  { label: 'In Progress', className: styles.statusProgress },
  { label: 'Done', className: styles.statusDone },
]

const prioritySamples = [
  { label: 'Low', className: styles.priorityLow },
  { label: 'Medium', className: styles.priorityMedium },
  { label: 'High', className: styles.priorityHigh },
  { label: 'Urgent', className: styles.priorityUrgent },
]

function App() {
  return (
    <AppShell
      className={styles.shell}
      navbar={{ width: 248, breakpoint: 'sm' }}
      padding={{ base: 'md', sm: 'xl' }}
    >
      <AppShell.Navbar className={styles.navbar} p="md">
        <div className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            T
          </span>
          <span>TaskTide</span>
        </div>

        <nav className={styles.navList} aria-label="Main navigation">
          {navigationItems.map((item) => (
            <NavLink
              key={item}
              className={styles.navLink}
              active={item === 'Dashboard'}
              href="#"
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
      </AppShell.Navbar>

      <AppShell.Main className={styles.main}>
        <header className={styles.header}>
          <div>
            <Title className={styles.pageTitle} order={1}>
              Design system preview
            </Title>
            <Text className={styles.pageSubtitle}>
              Reusable tokens for the TaskTide dashboard.
            </Text>
          </div>
          <Button className={styles.primaryButton}>Create task</Button>
        </header>

        <section aria-labelledby="statistics-heading">
          <h2 className={styles.sectionHeading} id="statistics-heading">
            Overview
          </h2>
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <Card className={styles.card} key={stat.label} padding="md">
                <Text className={styles.statLabel}>{stat.label}</Text>
                <Text className={styles.statValue}>{stat.value}</Text>
              </Card>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="components-heading"
          className={styles.section}
        >
          <h2 className={styles.sectionHeading} id="components-heading">
            Component states
          </h2>
          <div className={styles.demoGrid}>
            <Card className={styles.card} padding="lg">
              <Stack gap="md">
                <div>
                  <Text className={styles.columnHeading}>Status badges</Text>
                  <Text className={styles.bodyText}>
                    Status colours use the shared token layer.
                  </Text>
                </div>
                <Group gap="xs">
                  {statusSamples.map((status) => (
                    <Badge
                      className={`${styles.badge} ${status.className}`}
                      key={status.label}
                      variant="outline"
                    >
                      {status.label}
                    </Badge>
                  ))}
                </Group>
              </Stack>
            </Card>

            <Card className={styles.card} padding="lg">
              <Stack gap="md">
                <div>
                  <Text className={styles.columnHeading}>
                    Priority badges
                  </Text>
                  <Text className={styles.bodyText}>
                    Priority colours stay consistent across task views.
                  </Text>
                </div>
                <Group gap="xs">
                  {prioritySamples.map((priority) => (
                    <Badge
                      className={`${styles.badge} ${priority.className}`}
                      key={priority.label}
                      variant="outline"
                    >
                      {priority.label}
                    </Badge>
                  ))}
                </Group>
              </Stack>
            </Card>

            <Card className={styles.card} padding="lg">
              <Stack gap="md">
                <div>
                  <Text className={styles.columnHeading}>Form controls</Text>
                  <Text className={styles.bodyText}>
                    Inputs and buttons share the same radius tokens.
                  </Text>
                </div>
                <TextInput
                  classNames={{ input: styles.input }}
                  label="Task title"
                  placeholder="Add a task"
                />
                <Button className={styles.primaryButton} fullWidth>
                  Save task
                </Button>
              </Stack>
            </Card>

            <Card className={styles.panel} padding="lg">
              <Stack gap="md">
                <div>
                  <Text className={styles.columnHeading}>Progress panel</Text>
                  <Text className={styles.bodyText}>
                    Panel shadow and progress-track tokens are also reusable.
                  </Text>
                </div>
                <Progress
                  classNames={{
                    root: styles.progressRoot,
                    section: styles.progressSection,
                  }}
                  value={68}
                />
                <Group justify="space-between">
                  <Text className={styles.taskTitle}>Sprint completion</Text>
                  <Text className={styles.bodyText}>68%</Text>
                </Group>
              </Stack>
            </Card>
          </div>
        </section>
      </AppShell.Main>
    </AppShell>
  )
}

export default App
