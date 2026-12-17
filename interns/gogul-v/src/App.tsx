import { Button, Title, Text, Stack, Container } from '@mantine/core';

function App() {
  return (
    <Container py="xl">
      <Stack gap="md">
        <Title order={1}>TaskTide</Title>

        <Text>Manage your tasks efficiently.</Text>

        <Button>New Task</Button>

        <Button variant="outline">View Tasks</Button>
      </Stack>
    </Container>
  );
}

export default App;