import { FC } from 'react';

import { SettingsManager } from '@/shared/config';

import { BaseImage } from './base-image';

type LogoImageProps = {
  width: number;
  height: number;
};

export const LogoImage: FC<LogoImageProps> = ({ width, height }) => {
  return <BaseImage src={SettingsManager.getStaticFileUrl('logo.png')} width={width} height={height} />;
};
