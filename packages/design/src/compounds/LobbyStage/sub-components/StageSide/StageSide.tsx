/* @layer renderer-app @kind component */
import { Stack } from '@drizztdourden08/tessera/primitives';
import { groupCodes } from '../../behavior/group-codes';
import { StageCode } from '../StageCode';
import { StageConfig } from '../StageConfig';
import { StageSection } from '../StageSection';
import type { StageSideProps } from './StageSide.type';

const StageSide = ({ codes, config }: StageSideProps) => (
  <Stack as="aside" className="lobby-stage__side" gap="lg">
    {groupCodes(codes).map(({ section, codes: group }) => (
      <StageSection key={section} title={section}>
        {group.map((code) => <StageCode key={code.label} {...code} titled={code.label !== section} />)}
      </StageSection>
    ))}
    {config && <StageConfig {...config} />}
  </Stack>
);

export { StageSide };
