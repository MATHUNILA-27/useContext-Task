import {createContext, useState} from "react";
// Create a Context object for Authentication
// This will stores and share the login data globally
export const AuthContext = createContext();

const AuthProvider = ({children}) =>{
    //Create a state to store the logged in information
    const [user,setUser] = useState(null);

    //Function to login the user
    const login = (name) => {
        setUser(name);
    }

    //Function to logout the user
    const logout = () =>{
        setUser(null);
    }    
    return(
      <AuthContext.Provider value ={{user, login, logout}}>
         {/* ALL Wrapped component can access */}
        {children} 
      </AuthContext.Provider>
      

    )
}

export default AuthProvider