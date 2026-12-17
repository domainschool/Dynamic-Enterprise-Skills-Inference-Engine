import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Observatory ErrorBoundary caught:', error, info);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen ambient-observatory-bg flex items-center justify-center p-8">
          <div className="glass-panel rounded-3xl p-8 max-w-lg w-full shadow-glow-gap">
            <div className="flex items-center gap-3 text-signal-gap mb-4">
              <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
              <h2 className="text-h2 text-ink-primary">Application View Interrupted</h2>
            </div>
            <p className="text-ink-secondary mb-6">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-strong/20 text-brand-primary hover:bg-brand-strong/30 transition-all shadow-glow-primary text-sm font-medium"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

