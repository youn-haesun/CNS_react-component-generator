import { LiveProvider, LivePreview as ReactLivePreview, LiveError } from 'react-live';

interface LivePreviewProps {
  code: string;
  viewport?: 'mobile' | 'tablet' | 'desktop';
}

const viewportSizes = {
  mobile: '375px',
  tablet: '768px',
  desktop: '100%',
};

export function LivePreview({ code, viewport = 'desktop' }: LivePreviewProps) {
  const width = viewportSizes[viewport];
  const isMobileOrTablet = viewport !== 'desktop';

  return (
    <div className="preview-panel">
      <div className="panel-header">
        <h3>미리보기</h3>
      </div>
      <div className="preview-content">
        <LiveProvider code={code} noInline>
          <div
            className={`preview-render ${isMobileOrTablet ? 'preview-render--fixed' : ''}`}
            style={isMobileOrTablet ? { width, margin: '0 auto' } : {}}
          >
            <ReactLivePreview />
          </div>
          <LiveError className="preview-error" />
        </LiveProvider>
      </div>
    </div>
  );
}
