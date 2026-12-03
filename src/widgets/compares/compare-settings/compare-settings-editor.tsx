import CheckIcon from '@mui/icons-material/Check';
import { Alert } from '@mui/material';
import { type ReactNode, useRef, useState } from 'react';

import { useCompareSettingsQuery, useUpdateCompareSettings } from '@/entities/comparison';
import type { CompareSettings, UpdateCompareSettingsRequest } from '@/entities/comparison/types/compare-settings';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { getValidationErrors } from '@/shared/api/http';
import { QueryContent } from '@/shared/ui/views/query-content';
import { SettingsView } from '@/shared/ui/views/settings-view';

type Field = keyof UpdateCompareSettingsRequest;
type Props<K extends Field> = {
  field: K;
  title: string;
  alert: string;
  children: (value: CompareSettings[K], change: (value: CompareSettings[K]) => void) => ReactNode;
};

export function CompareSettingsEditor<K extends Field>(props: Props<K>) {
  const service = useSelectedService();
  return (
    <ServiceSettingsForm
      key={service.id}
      {...props}
      title={`${props.title} for ${service.name}`}
      serviceId={service.id}
    />
  );
}

function ServiceSettingsForm<K extends Field>({
  serviceId,
  field,
  title,
  alert,
  children
}: Props<K> & { serviceId: number }) {
  const query = useCompareSettingsQuery(serviceId, { enabled: Boolean(serviceId) });
  const mutation = useUpdateCompareSettings();
  const [draft, setDraft] = useState<CompareSettings[K]>();
  const value = draft ?? query.data?.settings[field];
  const canSave = value !== undefined && query.isSuccess && !query.isFetching && !mutation.isPending;
  const saving = useRef(false);
  const errors = getValidationErrors(mutation.error);

  function save() {
    if (!canSave || saving.current) return;
    saving.current = true;
    mutation.mutate(
      { serviceId, request: { [field]: value } },
      {
        onSuccess: () => setDraft((current) => (current === value ? undefined : current)),
        onSettled: () => {
          saving.current = false;
        }
      }
    );
  }

  return (
    <SettingsView
      title={title}
      alert={alert}
      validationErrors={errors}
      actions={[
        { label: 'Save settings', icon: <CheckIcon />, loading: mutation.isPending, disabled: !canSave, onClick: save }
      ]}
    >
      {mutation.isError && !errors.length && (
        <Alert severity="error">Could not save comparison settings. Try saving again.</Alert>
      )}
      <QueryContent query={query} label="comparison settings">
        {({ settings }) => children(draft ?? settings[field], setDraft)}
      </QueryContent>
    </SettingsView>
  );
}
