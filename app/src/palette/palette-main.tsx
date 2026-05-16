import { useRef } from "react";
import { useAtom } from "jotai";
import styled from "styled-components";

import { copyText, generateCssResult } from "../lib";
import { CssOutputTextarea } from "./css-output-textarea";
import { CopyCssButton } from "./css-copy-button";
import { SwatchGroup } from "./swatch-group";
import { colorGroupsAtom } from "../atoms";

const PaletteLayout = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
`;

const ColorView = styled.div`
  border: 2px solid #ccc;
  border-radius: 1.2rem;
  padding: 1rem;
`;

const CssOutput = styled.div``;

export function PaletteMain() {
  const [colorGroups] = useAtom(colorGroupsAtom);
  const cssOutputRef = useRef<HTMLTextAreaElement>(null);
  const cssResult = generateCssResult(colorGroups);
  const copyToClipboard = async () => {
    if (!cssOutputRef.current) {
      return;
    }
    const content = cssOutputRef.current.value;
    await copyText(content);
    alert("CSS 已成功複製！");
  };

  return (
    <PaletteLayout>
      <ColorView>
        {colorGroups.map((colorGroup, groupIndex) => (
          <SwatchGroup key={`group-${groupIndex}`} colorGroup={colorGroup} />
        ))}
      </ColorView>
      <CssOutput>
        <CssOutputTextarea ref={cssOutputRef} value={cssResult} readOnly />
        <CopyCssButton onClick={copyToClipboard}>Copy CSS</CopyCssButton>
      </CssOutput>
    </PaletteLayout>
  );
}
