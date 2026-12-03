import { Button, Stack, Typography } from '@mui/material';
import { Component, type ErrorInfo, type PropsWithChildren } from 'react';

interface State {
  failed: boolean;
}

export class AppErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render failed', error, info);
  }

  render() {
    return this.state.failed ? <AppErrorView /> : this.props.children;
  }
}

export function AppErrorView() {
  return (
    <Stack
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        p: 3,
        textAlign: 'center'
      }}
    >
      <Typography variant="h4">The interface could not be rendered</Typography>
      <Typography sx={{ color: 'text.secondary', mt: 1, mb: 3 }}>
        Reload the page to reopen Load Testing Hub.
      </Typography>
      <Button variant="contained" onClick={() => window.location.reload()}>
        Reload
      </Button>
    </Stack>
  );
}
