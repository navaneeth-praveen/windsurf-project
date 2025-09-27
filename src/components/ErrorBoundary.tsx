import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
          <h1 style={{ color: '#b91c1c', marginBottom: 12 }}>Something went wrong.</h1>
          <pre style={{ whiteSpace: 'pre-wrap', background: '#fff1f2', border: '1px solid #fecdd3', padding: 12, borderRadius: 8 }}>
            {this.state.error?.message}
          </pre>
          <p style={{ marginTop: 12 }}>Check the console for details.</p>
        </div>
      );
    }

    return this.props.children;
  }
}
