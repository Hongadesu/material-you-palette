import { useState, type ComponentProps } from "react";
import styled from "styled-components";
import { Check } from "lucide-react";

import type { Group } from "../types";

export const SwatchGroupBase = styled.div`
  margin-bottom: 1.5rem;
`;

export const SwatchTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #49454f;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const SwatchRow = styled.div`
  display: flex;
  height: 40px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.1);
`;

export const SwatchBase = styled.div`
  flex: 1;
  height: 100%;
  cursor: pointer;
  position: relative;

  & > div {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 0.25rem;
    display: flex;
    justify-content: center;
    align-items: center;
    color: hsl(120, 74%, 67%);
    background: hsla(120, 74%, 20%, 0.2);
  }
`;

export const Swatch = ({
  onCopy,
  ...props
}: ComponentProps<"div"> & { onCopy: () => Promise<void> }) => {
  const [copySuccess, setCopySuccess] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <SwatchBase
      onClick={() => {
        if (disabled) {
          return;
        }
        setDisabled(true);
        onCopy()
          .then(() => {
            setCopySuccess(true);
            return new Promise((resolve) => setTimeout(resolve, 1000));
          })
          .then(() => setCopySuccess(false))
          .finally(() => setDisabled(false));
      }}
      {...props}
    >
      {copySuccess && (
        <div>
          <Check />
        </div>
      )}
    </SwatchBase>
  );
};

type SwatchGroupProps = ComponentProps<"div"> & {
  colorGroup: Group;
};

export function SwatchGroup({ colorGroup, ...props }: SwatchGroupProps) {
  const copyColor = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
  };

  return (
    <SwatchGroupBase {...props}>
      <SwatchTitle>{colorGroup.name}</SwatchTitle>
      <SwatchRow>
        {colorGroup.colors.map((color, colorIndex) => (
          <Swatch
            key={`color-${colorIndex}`}
            style={{ background: color.hex }}
            title={`--system-${colorGroup.name}-${color.tone}: ${color.hex}`}
            onCopy={() => copyColor(color.hex)}
          />
        ))}
      </SwatchRow>
    </SwatchGroupBase>
  );
}
