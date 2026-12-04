import React from 'react';
import {Composition} from 'remotion';
import {GreatNorthernWar} from './GreatNorthernWar';
export const Root: React.FC = () => <Composition id="GreatNorthernWar" component={GreatNorthernWar} durationInFrames={1800} fps={30} width={1080} height={1920} />;