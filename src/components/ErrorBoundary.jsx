import { Component } from 'react'

/**
 * 通用错误边界：捕获子树渲染/副作用中的未处理异常，
 * 渲染 fallback 而非让整棵 React 树卸载（否则整页白屏）。
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // 便于排查：把真实错误打到控制台
    console.error('[ErrorBoundary] 捕获到渲染异常：', error, info)
    this.props.onError?.(error, info)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null
    }
    return this.props.children
  }
}
