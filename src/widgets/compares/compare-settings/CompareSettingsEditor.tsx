import CheckIcon from '@mui/icons-material/Check';
import { Alert } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useRef, useState, type ReactNode } from 'react';
import { compareSettingsApi } from '@/entities/comparison/api/compare-settings-api';
import { useUpdateCompareSettings } from '@/entities/comparison/api/compare-settings-mutations';
import type { CompareSettings, UpdateCompareSettingsRequest } from '@/entities/comparison/types/CompareSettings';
import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { getValidationErrors } from '@/shared/api/http/HTTPClient';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { SettingsView } from '@/shared/ui/views/SettingsView';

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
  const query = useQuery({ ...compareSettingsApi.getCompareSettings(serviceId), enabled: Boolean(serviceId) });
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
