import { createContext, useContext, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { User } from "@shared/schema";

interface UserContextType {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  // For demo purposes, we'll use a hardcoded user ID
  const { data: user, isLoading, error } = useQuery<User>({
    queryKey: ["/api/users", "demo-user-1"],
  });

  return (
    <UserContext.Provider value={{ user: user || null, isLoading, error }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
