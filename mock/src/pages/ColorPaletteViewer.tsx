import React from 'react';
import { PrimaryGold, Gray, WhiteAlpha, Red, Green, Orange, Blue } from '../styles/primitiveColors';
import { Text, Border, Background, Surface, Object as ObjectColors } from '../styles/semanticColors';

const primitiveSets = [
  { name: 'PrimaryGold', colors: PrimaryGold },
  { name: 'Gray', colors: Gray },
  { name: 'WhiteAlpha', colors: WhiteAlpha },
  { name: 'Red', colors: Red },
  { name: 'Green', colors: Green },
  { name: 'Orange', colors: Orange },
  { name: 'Blue', colors: Blue },
];

const semanticSets = [
  { name: 'Text', colors: Text },
  { name: 'Background', colors: Background },
  { name: 'Surface', colors: Surface },
  { name: 'Border', colors: Border },
  { name: 'Object', colors: ObjectColors },
];

// 共通カラースウォッチリストコンポーネント
const ColorSwatchList: React.FC<{
  title: string;
  colors: Record<string, string>;
}> = ({ title, colors }) => {
  const swatchWidth = 120;
  const swatchHeight = 80;
  return (
    <div style={{ marginBottom: 40 }}>
      <h2 style={{ fontSize: 20, marginBottom: 12, color: Text.HighEmphasis, textAlign: 'left' }}>{title}</h2>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {Object.keys(colors).map((key: string) => {
          const value = colors[key as keyof typeof colors];
          return (
            <div key={key} style={{ textAlign: 'center', marginBottom: 8, color: Text.HighEmphasis }}>
              <div style={{
                width: swatchWidth,
                height: swatchHeight,
                background: value,
                border: `1px solid ${Border.LowEmphasis}`,
                borderRadius: 8,
                marginBottom: 8,
                boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
              }} />
              <div style={{ fontSize: 12, color: Text.MediumEmphasis, width: swatchWidth, overflowWrap: 'break-word' }}>{key}</div>
              <div style={{ fontSize: 12, color: Text.HighEmphasis, width: swatchWidth, overflowWrap: 'break-word', textOverflow: 'ellipsis' }}>{value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ColorPaletteViewer: React.FC = () => {
  return (
    <div style={{ padding: 32, fontFamily: 'sans-serif', background: Surface.Primary, minHeight: '100vh' }}>
      <h1 style={{ fontSize: 32, marginBottom: 16, color: Text.HighEmphasis, textAlign: 'left' }}>Color Palette Viewer</h1>
   <div style={{color: Text.LowEmphasis, fontSize: 13, marginBottom: 32, textAlign: 'left'}}>
        ※このページは開発者向けのカラーパレット可視化用です。将来的にはStorybookでの表示を推奨。
      </div>
      {/* Primitive Color */}
   <h2 style={{ fontSize: 24, marginBottom: 16, color: Text.HighEmphasis, textAlign: 'left' }}>Primitive Color Tokens</h2>
        <div style={{color: Text.LowEmphasis, fontSize: 13, marginBottom: 32, textAlign: 'left'}}>
          Primitiveカラー一覧
        </div>
      {primitiveSets.map(set => (
        <ColorSwatchList key={set.name} title={set.name} colors={set.colors} />
      ))}
      {/* Semantic Color */}
      <div style={{ marginTop: 64, marginBottom: 24, borderTop: `2px dashed ${Border.LowEmphasis}`, paddingTop: 32 }}>
        <h2 style={{ fontSize: 24, marginBottom: 16, color: Text.HighEmphasis, textAlign: 'left' }}>Semantic Color Tokens</h2>
        <div style={{color: Text.LowEmphasis, fontSize: 13, marginBottom: 32, textAlign: 'left'}}>
          Semanticカラー（意味ベースのカラートークン）一覧
        </div>
        {semanticSets.map(set => (
          <ColorSwatchList key={set.name} title={set.name} colors={set.colors} />
        ))}
      </div>
    </div>
  );
};

export default ColorPaletteViewer; 