export const useSignUp = jest.fn(() => ({
    signUp: jest.fn(),
    isLoaded: true,
    signUpData: {},
  }));
  
  export const useSignIn = jest.fn(() => ({
    signIn: jest.fn(),
    isLoaded: true,
    signInData: {},
  }));
  
  export const ClerkProvider = ({ children }) => <div>{children}</div>;
  