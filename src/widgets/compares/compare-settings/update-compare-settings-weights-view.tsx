import { UpdateCompareSettingsWeightsForm } from '@/features/comparison/ui/forms/update-compare-settings-weights-form';
import { CompareSettingsEditor } from './compare-settings-editor';

export default function UpdateCompareSettingsWeightsView() {
  return (
    <CompareSettingsEditor
      field="weights"
      title="Compare weights"
      alert="Sum of metrics weight must not be more than 1"
    >
      {(value, change) => <UpdateCompareSettingsWeightsForm weights={value} setWeights={change} />}
    </CompareSettingsEditor>
  );
}
