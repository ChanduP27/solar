import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F0FDF4] p-6 text-center">
          <div className="max-w-md rounded-2xl border border-emerald-950/10 bg-white p-8">
            <h1 className="font-display text-2xl font-bold text-[#14532D]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-gray-600">
              Please reload the page to continue browsing Shri Sanwariya Solar Solution.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
