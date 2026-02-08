import { FC, ReactNode } from "react";
import scss from "./Layout.module.scss";
import ReduxProvider from "../../provider/ReduxProvider";

interface ILay {
  children: ReactNode;
}

const Layout: FC<ILay> = ({ children }) => {
  return (
    <ReduxProvider>
      <div className={scss.Layout}>
        <main>{children}</main>
      </div>
    </ReduxProvider>
  );
};

export default Layout;
