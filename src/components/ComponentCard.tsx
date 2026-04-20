import { useState } from 'react';
import type { GeneratedComponent } from '../types';
import { LivePreview } from './LivePreview';
import { CodeView } from './CodeView';

interface ComponentCardProps {
  component: GeneratedComponent;
  onRemove: (id: string) => void;
  onRegenerate: (prompt: string) => void;
  isLoading: boolean;
}

type Tab = 'preview' | 'code';
type Viewport = 'mobile' | 'tablet' | 'desktop';

export function ComponentCard({ component, onRemove, onRegenerate, isLoading }: ComponentCardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('preview');
  const [previewKey, setPreviewKey] = useState(0);
  const [viewport, setViewport] = useState<Viewport>('desktop');

  return (
    <div className="component-card">
      <div className="card-header">
        <p className="card-prompt">{component.prompt}</p>
        <div className="card-actions">
          <button
            className="btn-refresh"
            onClick={() => setPreviewKey((k) => k + 1)}
            title="미리보기 새로고침"
          >
            ↻
          </button>
          <button
            className="btn-regenerate"
            onClick={() => onRegenerate(component.prompt)}
            disabled={isLoading}
          >
            {isLoading ? '생성 중...' : '재생성'}
          </button>
          <button
            className="btn-remove"
            onClick={() => onRemove(component.id)}
          >
            삭제
          </button>
        </div>
      </div>
      <div className="card-tabs">
        <button
          className={`tab ${activeTab === 'preview' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          미리보기
        </button>
        <button
          className={`tab ${activeTab === 'code' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('code')}
        >
          코드
        </button>
      </div>
      {activeTab === 'preview' && (
        <div className="viewport-controls">
          <button
            className={`viewport-btn ${viewport === 'mobile' ? 'viewport-btn--active' : ''}`}
            onClick={() => setViewport('mobile')}
            title="모바일 뷰 (375px)"
          >
            📱 모바일
          </button>
          <button
            className={`viewport-btn ${viewport === 'tablet' ? 'viewport-btn--active' : ''}`}
            onClick={() => setViewport('tablet')}
            title="태블릿 뷰 (768px)"
          >
            📱 태블릿
          </button>
          <button
            className={`viewport-btn ${viewport === 'desktop' ? 'viewport-btn--active' : ''}`}
            onClick={() => setViewport('desktop')}
            title="데스크탑 뷰 (100%)"
          >
            🖥️ 데스크탑
          </button>
        </div>
      )}
      <div className="card-content">
        {activeTab === 'preview' ? (
          <LivePreview key={previewKey} code={component.code} viewport={viewport} />
        ) : (
          <CodeView code={component.code} />
        )}
      </div>
    </div>
  );
}
