import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  Group,
  Stack,
  Text,
} from '@mantine/core'
import { AppLayout } from './components/layout/AppLayout'
import { PageHeader } from './components/layout/PageHeader'
import { Sidebar } from './components/layout/Sidebar'
import type { AccountPanelUser } from './components/layout/AccountPanel'
import type { NavigationItemId } from './components/layout/NavigationMenu'
import styles from './App.module.css'

const pageTitles: Record<NavigationItemId, string> = {
  dashboard: 'Dashboard',
  board: 'Board',
  tasks: 'Tasks',
  people: 'People',
}

const previewUser: AccountPanelUser = {
  name: 'Gogul V',
  secondaryText: 'Frontend intern',
  initials: 'GV',
}

function App() {
  const [activeItem, setActiveItem] = useState<NavigationItemId>('dashboard')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <AppLayout
      sidebar={
        <Sidebar
          activeItem={activeItem}
          onLogout={() => undefined}
          onNavigationChange={setActiveItem}
          onSearch={setSearchQuery}
          user={previewUser}
        />
      }
    >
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
          description={
            searchQuery
              ? `Search preview: ${searchQuery}`
              : 'A temporary page that demonstrates the shared application layout.'
          }
          title={`${pageTitles[activeItem]} preview`}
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
