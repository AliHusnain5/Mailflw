import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';

export default class ErrorBoundary extends Component {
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

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/signin');
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f4fa] p-6 font-sans">
        <div className="w-full max-w-[420px] rounded-[28px] bg-white p-8 text-center shadow-[0_20px_40px_-10px_rgba(0,20,30,0.15)]">
          <AlertTriangle className="mx-auto mb-3 h-10 w-10 text-danger-600" aria-hidden="true" />
          <h1 className="mb-1 text-xl font-bold text-brand-900">Something went wrong</h1>
          <p className="mb-6 text-sm text-brand-400">
            An unexpected error occurred. Try reloading — if it keeps happening, please contact support.
          </p>
          <button
            onClick={this.handleReload}
            className="rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Back to sign in
          </button>
        </div>
      </div>
    );
  }
}