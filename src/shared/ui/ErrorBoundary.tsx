import { Component, type ErrorInfo, type ReactNode } from 'react';
import { envConfig } from '../config/env';

interface ErrorBoundaryProps {
  moduleName: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (envConfig.isDev) {
      console.error(`[${this.props.moduleName}] render error:`, error, info.componentStack);
    } else {
      console.error(`[${this.props.moduleName}] render error`);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto max-w-[1280px] px-5 py-28 sm:px-8">
          <div
            className="p-8"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Unable to load {this.props.moduleName}
            </h2>
            <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              An unexpected error interrupted this module. Other sections of the portal remain available.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="btn-primary mt-6"
            >
              Retry module
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
