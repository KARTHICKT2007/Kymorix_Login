import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error, info) {
    console.error('[UI ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#06050e] px-4 text-slate-100">
          <div className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-[#0b0818] p-7 text-center shadow-2xl">
            <h2 className="font-display text-xl font-bold text-white">
              Something went wrong
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-violet-600 px-5 text-xs font-semibold text-white hover:bg-violet-500"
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
