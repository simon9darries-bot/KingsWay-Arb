import { Component, type ErrorInfo, type ReactNode } from "react";

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-mist-50 p-8">
          <div className="max-w-[440px] rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-card">
            <h1 className="font-serif text-[28px] font-bold text-ink-900">Something went wrong</h1>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-500">
              The page hit an unexpected error. Reload to restart the market feed.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full bg-ks-600 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-ks-700"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
