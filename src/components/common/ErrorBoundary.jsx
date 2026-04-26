import React from 'react';
export class ErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(){ return { hasError: true }; }
  render(){ return this.state.hasError ? <div className="container"><h3>Something went wrong.</h3></div> : this.props.children; }
}
