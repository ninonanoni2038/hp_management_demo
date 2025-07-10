import React from 'react';
import { Background, Text, Surface, Border } from '../styles/semanticColors';

const Home: React.FC = () => {
  return (
    <div style={{
      background: Background.Default,
      minHeight: '100vh',
      padding: '24px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {/* ウェルカムメッセージ */}
        <div style={{
          background: Surface.Primary,
          border: `1px solid ${Border.LowEmphasis}`,
          borderRadius: '12px',
          padding: '32px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)',
        }}>
          <h1 style={{
            margin: '0 0 16px 0',
            fontSize: '28px',
            fontWeight: 'bold',
            color: Text.HighEmphasis,
          }}>
            Respo Mock Template
          </h1>
          <p style={{
            margin: 0,
            fontSize: '16px',
            color: Text.MediumEmphasis,
            lineHeight: 1.6,
          }}>
            レストランサービスプラットフォーム「Respo」のモックテンプレートです。<br />
            サイドバーとヘッダーの基本的なレイアウトを確認できます。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;