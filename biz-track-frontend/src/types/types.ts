export interface User {
    id: string;
    username: string;
    email: string;
    roles: string[];
  }
  
  export interface Client {
    id: string;
    ownerId?: string;
    name: string;
    company?: string;
    email?: string;
    phone?: string;
  }
  
  export interface RequestDTO {
    id: string;
    clientId: string;
    title: string;
    description?: string;
    status: "NOVO" | "U_TOKU" | "ZAVRSENO";
    priority?: number;
  }
  