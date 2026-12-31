import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

//
interface MainContextType {
  inv: inventario;
  changer: string;
  setInv: Dispatch<SetStateAction<inventario>>;
  setChanger: Dispatch<SetStateAction<string>>;
}

//
interface inventario {
  mainWeapon: string;
  secondary: string;
  accessorio1: string;
  accessorio2: string;
  accessorio3: string;
  accessorio4: string;
  consumabile1: string;
  consumabile2: string;
  consumabile3: string;
  consumabile4: string;
  consumabile5: string;
  consumabile6: string;
  consumabile7: string;
  consumabile8: string;
}
//
const MainContext = createContext<MainContextType | null>(null);

const MainContextProvider = ({ children }: { children: ReactNode }) => {
  // changer for objectlist
  const [changer, setChanger] = useState("");

  // inventario
  const [inv, setInv] = useState<inventario>({
    mainWeapon: "",
    secondary: "",
    accessorio1: "",
    accessorio2: "",
    accessorio3: "",
    accessorio4: "",
    consumabile1: "",
    consumabile2: "",
    consumabile3: "",
    consumabile4: "",
    consumabile5: "",
    consumabile6: "",
    consumabile7: "",
    consumabile8: "",
  });
  //   exports
  const value: MainContextType = { inv, setInv, changer, setChanger };
  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
};

const useMainContext = () => {
  const context = useContext(MainContext);
  if (!context) {
    throw new Error(
      "useMainContext deve essere usato dentro MainContextProvider",
    );
  }
  return context;
};

export { MainContextProvider, useMainContext };
