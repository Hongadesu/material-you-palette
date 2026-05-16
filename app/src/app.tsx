import styled from "styled-components";

import { Control } from "./control-section";
import { PaletteMain } from "./palette";

const AppLayout = styled.div`
  width: 100%;
  height: 100%;
  padding: 1.5rem 2rem;
  overflow-y: auto;
`;

const AppMain = styled.main`
  width: 100%;
  overflow: hidden;
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 2rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.05);
`;

const AppTitle = styled.h2`
  margin-top: 0;
  margin-bottom: 10px;
`;

const AppDescription = styled.p`
  color: #49454f;
  margin-bottom: 30px;
`;

function App() {
  return (
    <AppLayout>
      <AppMain>
        <AppTitle>Material You Palette</AppTitle>
        <AppDescription>
          選取一個來源顏色，系統會根據 Android 12 的 CAM16/HCT 規則產生 65
          種系統色調。
        </AppDescription>
        <Control />
        <PaletteMain />
      </AppMain>
    </AppLayout>
  );
}

export default App;
