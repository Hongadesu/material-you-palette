import { useAtom, useSetAtom } from "jotai";
import styled from "styled-components";

import { setSourceColorAtom, sourceColorAtom } from "./atoms";

const Section = styled.section`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  padding: 1.2rem;
  background: #f0eff4;
  border-radius: 1.2rem;
`;

const ColorInput = styled.input`
  width: 4rem;
  height: 4rem;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  background: none;
`;

const HexColor = styled.div`
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 0.25rem;
`;

const HexColorLabel = styled.div`
  font-size: 14px;
  color: #666;
`;

export function Control() {
  const [sourceColor] = useAtom(sourceColorAtom);
  const setSourceColor = useSetAtom(setSourceColorAtom);
  const onColorChange = (hex: string) => {
    setSourceColor(hex);
  };

  return (
    <Section>
      <ColorInput
        type="color"
        value={sourceColor}
        onChange={(e) => {
          const hex = e.target.value;
          onColorChange(hex);
        }}
      />
      <div>
        <HexColor>{sourceColor.toUpperCase()}</HexColor>
        <HexColorLabel>Source Color</HexColorLabel>
      </div>
    </Section>
  );
}
