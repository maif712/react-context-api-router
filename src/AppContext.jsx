import { createContext, useContext, useState } from "react";



const AppContext = createContext(null)



export function AppContextProvider({children}) {

    //Information
    const [counter, setCounter] = useState(0)

    const handleInc = () => {
        setCounter(prev => prev + 1)
    }

    const values = {
        counter,
        handleInc
    }


    return <AppContext value={values}>{children}</AppContext>
}

export default AppContext



export const useAppContext = () => useContext(AppContext)