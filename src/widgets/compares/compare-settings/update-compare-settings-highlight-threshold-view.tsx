import { UpdateCompareSettingsHighlightThresholdForm } from '@/features/comparison/ui/forms/update-compare-settings-highlight-threshold-form';
import { CompareSettingsEditor } from './compare-settings-editor';

export default function UpdateCompareSettingsHighlightThresholdView() {
  return (
    <CompareSettingsEditor
      field="highlightThreshold"
      title="Compare highlight threshold"
      alert="On this page, you can configure the percentage thresholds for highlighting results when they exceed the defined limits"
    >
      {(value, change) => (
        <UpdateCompareSettingsHighlightThresholdForm highlightThreshold={value} setHighlightThreshold={change} />
      )}
    </CompareSettingsEditor>
  );
}
