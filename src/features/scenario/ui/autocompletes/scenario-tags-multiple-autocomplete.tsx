import { BaseMultipleAutocomplete } from '@/shared/ui/autocompletes/base-multiple-autocomplete';
import { FC } from 'react';
import { ScenarioTag } from '@/entities/scenario/types/scenarios';

type ScenarioTagsMultipleAutocompleteProps = {
  tags: ScenarioTag[];
  setTags: (tags: ScenarioTag[]) => void;
};

export const ScenarioTagsMultipleAutocomplete: FC<ScenarioTagsMultipleAutocompleteProps> = (props) => {
  const { tags, setTags } = props;

  return (
    <BaseMultipleAutocomplete
      value={tags}
      options={[ScenarioTag.Latest, ScenarioTag.Legacy, ScenarioTag.Experiment]}
      label={'Tags'}
      getOptionLabel={(option: ScenarioTag) => option}
      onChange={setTags}
    />
  );
};
