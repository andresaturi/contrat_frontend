import { createContext, useContext, useState } from "react";

const EmpresaContext = createContext();

export function EmpresaProvider({ children }) {
  const [empresa, setEmpresa] = useState(() => {
    const cache = localStorage.getItem("empresa");
    
    return cache ? JSON.parse(cache) : null;
  });
 
  return (
    <EmpresaContext.Provider
      value={{
        empresa,
        setEmpresa,
      }}
    >
      {children}
    </EmpresaContext.Provider>
  );
}

export function useEmpresa() {
  return useContext(EmpresaContext);
}