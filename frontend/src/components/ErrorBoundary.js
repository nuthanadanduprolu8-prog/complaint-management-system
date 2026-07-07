import React from 'react';
import ServerErrorPage from '../pages/ServerErrorPage';

// Class component required by React for error boundaries (no hook equivalent yet).
// Catches render-time crashes anywhere below it and shows the 500 page instead
// of a blank white screen.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info);
  }

  render() {
    if (this.state.hasError) return <ServerErrorPage />;
    return this.props.children;
  }
}

export default ErrorBoundary;
