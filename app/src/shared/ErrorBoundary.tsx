import { Component } from 'react';

// Catches a crash inside its children and shows the error instead of a blank page.
// (One of the few places you still need a class component.)
export class ErrorBoundary extends Component<{ children: React.ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return <p role="alert" style={{ color: 'crimson' }}>💥 Crashed: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}
