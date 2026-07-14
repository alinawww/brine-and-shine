import { DarkPanel, PanelSectionLabel, StatBox } from 'brine-and-shine-design-system';

export const Simple = () => (
  <DarkPanel>
    <p style={{ color: '#FDF4E3', fontFamily: 'var(--font-body)' }}>
      Recipe details live inside a DarkPanel.
    </p>
  </DarkPanel>
);

export const RecipeSection = () => (
  <DarkPanel>
    <PanelSectionLabel>🧪 Brine</PanelSectionLabel>
    <p style={{ color: 'rgba(253,244,227,0.9)', fontFamily: 'var(--font-body)', fontSize: 13, marginBottom: 20 }}>
      For 1kg cucumbers: 1L cold water, 20g non-iodized salt.
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      <StatBox label="⏳ Ready in">3–7 days at room temperature.</StatBox>
      <StatBox label="💡 Pro Tip">A grape leaf keeps cucumbers crisp.</StatBox>
    </div>
  </DarkPanel>
);
